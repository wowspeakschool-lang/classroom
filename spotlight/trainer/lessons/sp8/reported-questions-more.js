/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-reported-questions-more",
 "grade": 8,
 "group": "10+",
 "module": "Module 6 · Culture Exchanges",
 "topic": "Reported Speech (questions)",
 "title": "Reported questions: asked, wanted to know, wondered; Could you tell me…? or He asked…?",
 "memo": {
  "rule": "Пересказываем чужой вопрос: {b:asked}, {b:wanted to know}, {b:wondered}, {b:inquired}. Время, местоимения и слова времени сдвигаются — как в пересказе обычных предложений.",
  "table": {
   "title": "Чем начать пересказ",
   "head": [
    "Глагол",
    "Пример"
   ],
   "rows": [
    [
     "{b:asked}\nспросил",
     "He {b:asked} where I lived.\nОн спросил, где я живу."
    ],
    [
     "{b:wanted to know}\nхотел узнать",
     "She {b:wanted to know} if I was hungry.\nОна хотела узнать, голоден ли я."
    ],
    [
     "{b:wondered}\nему было интересно",
     "I {b:wondered} why he was late.\nМне было интересно, почему он опоздал."
    ],
    [
     "{b:inquired}\nосведомился (официально)",
     "The officer {b:inquired} how long I would stay.\nСотрудник осведомился, сколько я пробуду."
    ]
   ]
  },
  "tables": [
   {
    "title": "Что сдвигается",
    "head": [
     "Вопрос",
     "Пересказ"
    ],
    "rows": [
     [
      "Do you {b:like} it?",
      "…if I {o:liked} it"
     ],
     [
      "Are you {b:working}?",
      "…if I {o:was working}"
     ],
     [
      "Have you {b:seen} it?\nDid you {b:see} it?",
      "…if I {o:had seen} it"
     ],
     [
      "Will you {b:come}?",
      "…if I {o:would come}"
     ],
     [
      "{b:now} · {b:here} · {b:this}",
      "{o:then} · {o:there} · {o:that}"
     ],
     [
      "{b:today} · {b:tomorrow}",
      "{o:that day} · {o:the next day}"
     ],
     [
      "{b:yesterday} · {b:ago}",
      "{o:the day before} · {o:before}"
     ]
    ]
   },
   {
    "title": "Пересказ или вежливый вопрос?",
    "head": [
     "",
     "Пример",
     "Время"
    ],
    "rows": [
     [
      "*пересказ*",
      "He asked where the bank {o:was}.\nОн спросил, где банк.",
      "{o:сдвигается}, в конце точка"
     ],
     [
      "*вежливый вопрос*",
      "Could you tell me where the bank {b:is}?\nНе подскажете, где банк?",
      "{b:не сдвигается}, в конце «?»"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She wondered where was I.",
    "good": "She wondered where I was.",
    "why": "После wondered порядок тоже прямой."
   },
   {
    "bad": "Could you tell me where is the bank?",
    "good": "Could you tell me where the bank is?",
    "why": "В вежливом вопросе порядок тоже прямой."
   },
   {
    "bad": "He asked if I will come.",
    "good": "He asked if I would come.",
    "why": "После asked: will → *would*."
   }
  ],
  "remember": "Вежливый вопрос (Could you tell me…? Do you know…?) задаём *сейчас* — время {b:не сдвигаем}. Пересказ (He asked…) — время {o:сдвигаем}. Порядок слов в обоих — прямой.",
  "note": "Местоимения — по смыслу: \"Is this your bag?\" → He asked if that was *my* bag.",
  "examples": [
   {
    "en": "The passport officer inquired how long I would stay in the country.",
    "ru": "Сотрудник паспортного контроля осведомился, сколько я пробуду в стране."
   },
   {
    "en": "My friend wanted to know if I had ever been to Scotland.",
    "ru": "Мой друг хотел узнать, был ли я когда-нибудь в Шотландии."
   },
   {
    "en": "She asked what I had done the day before.",
    "ru": "Она спросила, что я делал накануне."
   },
   {
    "en": "Could you tell me where the bus stop is?",
    "ru": "Не подскажете, где остановка автобуса?"
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Слова времени и места: что во что превращается",
   "hint": "В пересказе «сейчас, здесь, сегодня» становятся «тогда, там, в тот день».",
   "items": [
    {
     "pairs": [
      {
       "l": "today",
       "r": "that day",
       "why": "*today* → *that day* — «в тот день»."
      },
      {
       "l": "tomorrow",
       "r": "the next day",
       "why": "*tomorrow* → *the next day* — «на следующий день»."
      },
      {
       "l": "yesterday",
       "r": "the day before",
       "why": "*yesterday* → *the day before* — «накануне»."
      },
      {
       "l": "now",
       "r": "then",
       "why": "*now* → *then* — «тогда»."
      },
      {
       "l": "here",
       "r": "there",
       "why": "*here* → *there* — «там»."
      },
      {
       "l": "two days ago",
       "r": "two days before",
       "why": "*ago* → *before* — «до того»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "this week",
        "r": "that week",
        "why": "*this* → *that*: this week → *that week*."
       },
       {
        "l": "next week",
        "r": "the following week",
        "why": "*next week* → *the following week* — «на следующей неделе»."
       },
       {
        "l": "last week",
        "r": "the week before",
        "why": "*last week* → *the week before* — «неделей раньше»."
       },
       {
        "l": "tomorrow",
        "r": "the following day",
        "why": "*tomorrow* → *the following day* (или the next day)."
       },
       {
        "l": "here",
        "r": "there",
        "why": "*here* → *there* — «там»."
       },
       {
        "l": "a year ago",
        "r": "a year before",
        "why": "*ago* → *before* — «до того»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Сдвинь время",
   "hint": "Present → Past, Present Perfect и Past Simple → Past Perfect (had + V3), will → would.",
   "items": [
    {
     "q": "\"Have you visited Edinburgh?\" → She asked if I ___ Edinburgh.",
     "opts": [
      {
       "t": "had visited",
       "ok": true,
       "why": "have visited → *had visited*: после asked время сдвигается на шаг назад."
      },
      {
       "t": "have visited",
       "why": "После asked / wanted to know / wondered время сдвигается на шаг назад. have visited → *had visited*."
      },
      {
       "t": "would visit",
       "why": "*would* — из will. А в вопросе было have visited → *had visited*."
      }
     ],
     "retry": {
      "q": "\"Have you tried fish and chips?\" → He asked if I ___ fish and chips.",
      "opts": [
       {
        "t": "had tried",
        "ok": true,
        "why": "have tried → *had tried*: после asked время сдвигается на шаг назад."
       },
       {
        "t": "have tried",
        "why": "После asked / wanted to know / wondered время сдвигается на шаг назад. have tried → *had tried*."
       },
       {
        "t": "would try",
        "why": "*would* — из will. А в вопросе было have tried → *had tried*."
       }
      ]
     }
    },
    {
     "q": "\"Will you come to the party?\" → Tom asked if I ___ to the party.",
     "opts": [
      {
       "t": "would come",
       "ok": true,
       "why": "will → *would*: would come."
      },
      {
       "t": "will come",
       "why": "После asked / wanted to know / wondered время сдвигается на шаг назад. will → *would*."
      },
      {
       "t": "had come",
       "why": "*had come* — из came или have come. А в вопросе было will → *would come*."
      }
     ],
     "retry": {
      "q": "\"Will it rain tomorrow?\" → I wondered if it ___ the next day.",
      "opts": [
       {
        "t": "would rain",
        "ok": true,
        "why": "will → *would*: would rain."
       },
       {
        "t": "will rain",
        "why": "После asked / wanted to know / wondered время сдвигается на шаг назад. will → *would*."
       },
       {
        "t": "rains",
        "why": "В вопросе было will → *would rain*."
       }
      ]
     }
    },
    {
     "q": "\"What are you doing?\" → Mum wanted to know what I ___.",
     "opts": [
      {
       "t": "was doing",
       "ok": true,
       "why": "are doing → *was doing*: сдвиг на шаг назад."
      },
      {
       "t": "am doing",
       "why": "После asked / wanted to know / wondered время сдвигается на шаг назад. am doing → *was doing*."
      },
      {
       "t": "was I doing",
       "why": "Порядок слов прямой: сначала *кто*, потом *глагол*. what *I was doing*."
      }
     ],
     "retry": {
      "q": "\"Where are you going?\" → Dad wanted to know where I ___.",
      "opts": [
       {
        "t": "was going",
        "ok": true,
        "why": "are going → *was going*: сдвиг на шаг назад."
       },
       {
        "t": "am going",
        "why": "После asked / wanted to know / wondered время сдвигается на шаг назад. am going → *was going*."
       },
       {
        "t": "was I going",
        "why": "Порядок слов прямой: сначала *кто*, потом *глагол*. where *I was going*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Потерялась в Лондоне",
   "hint": "Вежливый вопрос (Could you tell me…?) — время не сдвигается. Пересказ (He asked…) — сдвигается. Порядок слов прямой в обоих.",
   "items": [
    {
     "names": [
      "Anna",
      "Ben"
     ],
     "scene": "Аня рассказывает Бену, как искала Британский музей.",
     "lines": [
      {
       "who": 1,
       "t": "Did you find the British Museum?"
      },
      {
       "who": 0,
       "t": "Yes, but first I got lost. I asked a man, \"Could you tell me where the museum ___?\"",
       "opts": [
        {
         "t": "is",
         "ok": true,
         "why": "Вежливый вопрос (Could you tell me…? Do you know…?) мы задаём *сейчас* — время не сдвигается. where the museum *is*."
        },
        {
         "t": "was",
         "why": "Вежливый вопрос (Could you tell me…? Do you know…?) мы задаём *сейчас* — время не сдвигается. Нужно *is*."
        },
        {
         "t": "is it",
         "why": "В вежливом вопросе порядок прямой и лишнего it нет: where the museum *is*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And did he know?"
      },
      {
       "who": 0,
       "t": "No! He just asked me ___ a map.",
       "opts": [
        {
         "t": "if I had",
         "ok": true,
         "why": "Пересказ вопроса «да / нет»: asked me *if I had*."
        },
        {
         "t": "had I",
         "why": "Порядок слов прямой: сначала *кто*, потом *глагол*. Нужно *if I had*."
        },
        {
         "t": "do you have",
         "why": "Это прямой вопрос, а Аня пересказывает: asked me *if I had*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh no! What happened next?"
      },
      {
       "who": 0,
       "t": "A woman ___ to know where I was from.",
       "opts": [
        {
         "t": "wanted",
         "ok": true,
         "why": "*wanted to know* — «хотела узнать»."
        },
        {
         "t": "asked",
         "why": "*asked to know* не говорят. Либо asked where…, либо *wanted to know* where…"
        },
        {
         "t": "wondered",
         "why": "*wondered to know* не говорят. Либо wondered where…, либо *wanted to know* where…"
        }
       ]
      },
      {
       "who": 1,
       "t": "Was she helpful?"
      },
      {
       "who": 0,
       "t": "Very! She showed me the way and asked if I ___ to London before.",
       "opts": [
        {
         "t": "had been",
         "ok": true,
         "why": "have been → *had been*: сдвиг после asked."
        },
        {
         "t": "have been",
         "why": "После asked / wanted to know / wondered время сдвигается на шаг назад. have been → *had been*."
        }
       ]
      }
     ],
     "why": "Вежливый вопрос: where the museum is. Пересказ: asked if I had…, wanted to know…, asked if I had been…",
     "retry": {
      "names": [
       "Ella",
       "Max"
      ],
      "scene": "Макс рассказывает Элле, как искал замок в Эдинбурге.",
      "lines": [
       {
        "who": 0,
        "t": "Did you see Edinburgh Castle?"
       },
       {
        "who": 1,
        "t": "Yes! I asked a policeman, \"Do you know when the castle ___?\"",
        "opts": [
         {
          "t": "opens",
          "ok": true,
          "why": "Вежливый вопрос (Could you tell me…? Do you know…?) мы задаём *сейчас* — время не сдвигается. when the castle *opens*."
         },
         {
          "t": "opened",
          "why": "Вежливый вопрос (Could you tell me…? Do you know…?) мы задаём *сейчас* — время не сдвигается. Нужно *opens*."
         },
         {
          "t": "does open",
          "why": "В вежливом вопросе does не нужен, порядок прямой: when the castle *opens*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What did he say?"
       },
       {
        "who": 1,
        "t": "He didn't know, but he ___ if I had a guidebook.",
        "opts": [
         {
          "t": "asked",
          "ok": true,
          "why": "*asked if…* — «спросил, есть ли»."
         },
         {
          "t": "wanted",
          "why": "После wanted нужно *to know*: wanted to know if… А здесь одно слово — *asked*."
         },
         {
          "t": "said",
          "why": "*said* — пересказ утверждения. Вопрос пересказываем с *asked*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And then?"
       },
       {
        "who": 1,
        "t": "An old lady wondered why I ___ alone.",
        "opts": [
         {
          "t": "was travelling",
          "ok": true,
          "why": "am travelling → *was travelling*; порядок прямой."
         },
         {
          "t": "am travelling",
          "why": "После asked / wanted to know / wondered время сдвигается на шаг назад. Нужно *was travelling*."
         },
         {
          "t": "was I travelling",
          "why": "Порядок слов прямой: сначала *кто*, потом *глагол*. why *I was travelling*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Funny!"
       },
       {
        "who": 1,
        "t": "She also wanted to know how long I ___ in Scotland.",
        "opts": [
         {
          "t": "would stay",
          "ok": true,
          "why": "will stay → *would stay*."
         },
         {
          "t": "will stay",
          "why": "После asked / wanted to know / wondered время сдвигается на шаг назад. will → *would*."
         }
        ]
       }
      ],
      "why": "Вежливый вопрос: when the castle opens. Пересказ: asked if…, wondered why I was travelling, wanted to know how long I would stay."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши слово времени или местоимение",
   "say": "Впиши недостающие слова.",
   "hint": "Слова времени в пересказе переходят в прошлое: «сегодня» → «в тот день», «вчера» → «накануне». Местоимение — по смыслу: кого спрашивали.",
   "items": [
    {
     "q": "\"Are you free today?\" → She asked if I was free ___.",
     "answers": [
      "that day"
     ],
     "why": "today → *that day*.",
     "wrong": [
      {
       "a": [
        "today"
       ],
       "why": "В пересказе today → *that day*."
      },
      {
       "a": [
        "this day"
       ],
       "why": "Говорят *that day*."
      }
     ],
     "other": "Нужно два слова: «в тот день».",
     "retry": {
      "q": "\"Is the shop open now?\" → He asked if the shop was open ___.",
      "answers": [
       "then"
      ],
      "why": "now → *then*.",
      "wrong": [
       {
        "a": [
         "now"
        ],
        "why": "В пересказе now → *then*."
       }
      ],
      "other": "Нужно одно слово: «тогда»."
     }
    },
    {
     "q": "\"What did you do yesterday?\" → Mum wanted to know what I had done ___.",
     "answers": [
      "the day before",
      "the previous day"
     ],
     "why": "yesterday → *the day before* (the previous day).",
     "wrong": [
      {
       "a": [
        "yesterday"
       ],
       "why": "В пересказе yesterday → *the day before*."
      },
      {
       "a": [
        "the next day",
        "the following day"
       ],
       "why": "Это «на следующий день» — из tomorrow. yesterday → *the day before*."
      }
     ],
     "other": "Нужно «накануне»: три слова.",
     "retry": {
      "q": "\"Where will you go tomorrow?\" → She asked where I would go ___.",
      "answers": [
       "the next day",
       "the following day"
      ],
      "why": "tomorrow → *the next day* (the following day).",
      "wrong": [
       {
        "a": [
         "tomorrow"
        ],
        "why": "В пересказе tomorrow → *the next day*."
       },
       {
        "a": [
         "the day before",
         "the previous day"
        ],
        "why": "Это «накануне» — из yesterday. tomorrow → *the next day*."
       }
      ],
      "other": "Нужно «на следующий день»: три слова."
     }
    },
    {
     "q": "\"Is this your passport?\" → The officer asked me if that was ___ passport.",
     "answers": [
      "my"
     ],
     "why": "Сотрудник спрашивал *меня* про *мой* паспорт: your → *my*.",
     "wrong": [
      {
       "a": [
        "your"
       ],
       "why": "Местоимение меняем по смыслу: сотрудник спросил меня — значит, *my* passport."
      },
      {
       "a": [
        "his"
       ],
       "why": "Сотрудник спрашивал про паспорт того, кому задал вопрос, — про мой: *my*."
      }
     ],
     "other": "Подумай, чей паспорт.",
     "retry": {
      "q": "\"Are these your bags?\" → The porter asked us if those were ___ bags.",
      "answers": [
       "our"
      ],
      "why": "Носильщик спрашивал *нас* про *наши* сумки: your → *our*.",
      "wrong": [
       {
        "a": [
         "your"
        ],
        "why": "Местоимение меняем по смыслу: спросили нас — значит, *our* bags."
       },
       {
        "a": [
         "their"
        ],
        "why": "Спрашивали нас про наши сумки: *our*."
       }
      ],
      "other": "Подумай, чьи сумки."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Пересказ или вежливый вопрос?",
   "hint": "Пересказ — He asked / wondered / wanted to know…, время сдвинуто, в конце точка. Вежливый вопрос — Could you tell me…? Do you know…?, время не сдвигается, в конце «?».",
   "items": [
    {
     "cols": [
      "Пересказ вопроса",
      "Вежливый вопрос"
     ],
     "cards": [
      {
       "t": "She asked where the bank was.",
       "c": 0,
       "why": "*She asked…* — пересказ; is → was."
      },
      {
       "t": "He wondered if the bus was late.",
       "c": 0,
       "why": "*He wondered…* — пересказ; is → was."
      },
      {
       "t": "They wanted to know what time it was.",
       "c": 0,
       "why": "*They wanted to know…* — пересказ; is → was."
      },
      {
       "t": "Could you tell me where the bank is?",
       "c": 1,
       "why": "*Could you tell me…?* — вежливый вопрос, is не сдвигается."
      },
      {
       "t": "Do you know if the bus is late?",
       "c": 1,
       "why": "*Do you know…?* — вежливый вопрос, is не сдвигается."
      },
      {
       "t": "Can you tell me what time it is?",
       "c": 1,
       "why": "*Can you tell me…?* — вежливый вопрос, is не сдвигается."
      }
     ],
     "why": "Пересказ: asked / wondered / wanted to know + сдвиг времени. Вежливый вопрос: Could you tell me / Do you know… + время как есть.",
     "retry": {
      "cols": [
       "Пересказ вопроса",
       "Вежливый вопрос"
      ],
      "cards": [
       {
        "t": "Mum asked when the film started.",
        "c": 0,
        "why": "*Mum asked…* — пересказ; starts → started."
       },
       {
        "t": "I wondered why Tom was so quiet.",
        "c": 0,
        "why": "*I wondered…* — пересказ; is → was."
       },
       {
        "t": "The officer inquired where I was staying.",
        "c": 0,
        "why": "*The officer inquired…* — пересказ; am staying → was staying."
       },
       {
        "t": "Do you know when the film starts?",
        "c": 1,
        "why": "*Do you know…?* — вежливый вопрос, starts не сдвигается."
       },
       {
        "t": "Could you tell me how much this costs?",
        "c": 1,
        "why": "*Could you tell me…?* — вежливый вопрос, costs не сдвигается."
       },
       {
        "t": "Can you tell me where the hotel is?",
        "c": 1,
        "why": "*Can you tell me…?* — вежливый вопрос, is не сдвигается."
       }
      ],
      "why": "Пересказ: asked / wondered / inquired + сдвиг времени. Вежливый вопрос: Could you tell me / Do you know… + время как есть."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи или спроси вежливо",
   "say": "Напиши предложение целиком.",
   "hint": "Пересказ: время на шаг назад, слова времени и места тоже меняются, местоимения по смыслу. Вежливый вопрос: порядок прямой, время не сдвигается.",
   "items": [
    {
     "src": "\"How long have you lived here?\"",
     "task": "Перескажи, начни с My new neighbour asked …",
     "answers": [
      "My new neighbour asked how long I had lived there.",
      "My new neighbour asked me how long I had lived there."
     ],
     "why": "have lived → *had lived*, you → I, here → *there*; порядок прямой.",
     "wrong": [
      {
       "a": [
        "My new neighbour asked how long I had lived here."
       ],
       "why": "here → *there*."
      },
      {
       "a": [
        "My new neighbour asked how long I have lived there.",
        "My new neighbour asked how long I have lived here."
       ],
       "why": "После asked / wanted to know / wondered время сдвигается на шаг назад. have lived → *had lived*."
      },
      {
       "a": [
        "My new neighbour asked how long had I lived there.",
        "My new neighbour asked how long had I lived here."
       ],
       "why": "Порядок слов прямой: сначала *кто*, потом *глагол*. how long *I had lived* there."
      }
     ],
     "other": "Схема: My new neighbour asked how long I had lived there.",
     "retry": {
      "src": "\"What have you bought here?\"",
      "task": "Перескажи, начни с My sister asked …",
      "answers": [
       "My sister asked what I had bought there.",
       "My sister asked me what I had bought there."
      ],
      "why": "have bought → *had bought*, you → I, here → *there*; порядок прямой.",
      "wrong": [
       {
        "a": [
         "My sister asked what I had bought here."
        ],
        "why": "here → *there*."
       },
       {
        "a": [
         "My sister asked what I have bought there.",
         "My sister asked what I have bought here."
        ],
        "why": "После asked / wanted to know / wondered время сдвигается на шаг назад. have bought → *had bought*."
       },
       {
        "a": [
         "My sister asked what had I bought there.",
         "My sister asked what had I bought here."
        ],
        "why": "Порядок слов прямой: сначала *кто*, потом *глагол*. what *I had bought* there."
       }
      ],
      "other": "Схема: My sister asked what I had bought there."
     }
    },
    {
     "src": "\"Will you help me tomorrow?\"",
     "task": "Перескажи, начни с Jack wondered …",
     "answers": [
      "Jack wondered if I would help him the next day.",
      "Jack wondered if I would help him the following day.",
      "Jack wondered whether I would help him the next day.",
      "Jack wondered whether I would help him the following day."
     ],
     "why": "«Да / нет» → if; will → *would*; me → him; tomorrow → *the next day*.",
     "wrong": [
      {
       "a": [
        "Jack wondered if I would help him tomorrow.",
        "Jack wondered whether I would help him tomorrow."
       ],
       "why": "tomorrow → *the next day*."
      },
      {
       "a": [
        "Jack wondered if I will help him the next day.",
        "Jack wondered if I will help him tomorrow.",
        "Jack wondered whether I will help him the next day.",
        "Jack wondered whether I will help him tomorrow."
       ],
       "why": "После asked / wanted to know / wondered время сдвигается на шаг назад. will → *would*."
      },
      {
       "a": [
        "Jack wondered if I would help me the next day.",
        "Jack wondered whether I would help me the next day."
       ],
       "why": "Помочь нужно было Джеку — me → *him*."
      }
     ],
     "other": "Схема: Jack wondered if I would help him the next day.",
     "retry": {
      "src": "\"Will you call me next week?\"",
      "task": "Перескажи, начни с Grandma wondered …",
      "answers": [
       "Grandma wondered if I would call her the following week.",
       "Grandma wondered if I would call her the week after.",
       "Grandma wondered whether I would call her the following week.",
       "Grandma wondered whether I would call her the week after."
      ],
      "why": "«Да / нет» → if; will → *would*; me → her; next week → *the following week*.",
      "wrong": [
       {
        "a": [
         "Grandma wondered if I would call her next week.",
         "Grandma wondered whether I would call her next week."
        ],
        "why": "next week → *the following week*."
       },
       {
        "a": [
         "Grandma wondered if I will call her the following week.",
         "Grandma wondered if I will call her next week.",
         "Grandma wondered whether I will call her the following week.",
         "Grandma wondered whether I will call her next week."
        ],
        "why": "После asked / wanted to know / wondered время сдвигается на шаг назад. will → *would*."
       },
       {
        "a": [
         "Grandma wondered if I would call me the following week.",
         "Grandma wondered whether I would call me the following week."
        ],
        "why": "Звонить нужно бабушке — me → *her*."
       }
      ],
      "other": "Схема: Grandma wondered if I would call her the following week."
     }
    },
    {
     "src": "\"Where is the post office?\"",
     "task": "Спроси вежливо, начни с Could you tell me …",
     "answers": [
      "Could you tell me where the post office is?"
     ],
     "why": "Вежливый вопрос: прямой порядок, время не сдвигается, в конце «?».",
     "wrong": [
      {
       "a": [
        "Could you tell me where is the post office?"
       ],
       "why": "Порядок слов прямой: сначала *кто*, потом *глагол*. where *the post office is*."
      },
      {
       "a": [
        "Could you tell me where the post office was?"
       ],
       "why": "Вежливый вопрос (Could you tell me…? Do you know…?) мы задаём *сейчас* — время не сдвигается. Нужно *is*."
      }
     ],
     "other": "Схема: Could you tell me where + the post office + is?",
     "retry": {
      "src": "\"When does the next train leave?\"",
      "task": "Спроси вежливо, начни с Could you tell me …",
      "answers": [
       "Could you tell me when the next train leaves?"
      ],
      "why": "Вежливый вопрос: does пропадает, порядок прямой, время не сдвигается.",
      "wrong": [
       {
        "a": [
         "Could you tell me when does the next train leave?"
        ],
        "why": "В вежливом вопросе does пропадает, порядок прямой: when the next train *leaves*."
       },
       {
        "a": [
         "Could you tell me when the next train left?"
        ],
        "why": "Вежливый вопрос (Could you tell me…? Do you know…?) мы задаём *сейчас* — время не сдвигается. Нужно *leaves*."
       },
       {
        "a": [
         "Could you tell me when the next train leave?"
        ],
        "why": "does пропал — значит, у глагола появляется -s: the train *leaves*."
       }
      ],
      "other": "Схема: Could you tell me when + the next train + leaves?"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Пересказ: прямой порядок, время сдвинуто. Вежливый вопрос: прямой порядок, время не сдвигается.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "Порядок прямой везде; время сдвигается только в пересказе.",
     "rows": [
      {
       "s": "She wanted to know where I had been.",
       "ok": true,
       "why": "have been → had been, порядок прямой — всё верно.",
       "brief": "where I had been."
      },
      {
       "s": "Could you tell me where the toilet is?",
       "ok": true,
       "why": "Вежливый вопрос: прямой порядок, is не сдвигается — всё верно.",
       "brief": "where the toilet is."
      },
      {
       "s": "He wondered where was the hotel.",
       "ok": false,
       "why": "Порядок слов прямой: сначала *кто*, потом *глагол*. Правильно: He wondered where *the hotel was*.",
       "brief": "Нужно the hotel was."
      },
      {
       "s": "Do you know if the museum was open now?",
       "ok": false,
       "why": "Вежливый вопрос (Could you tell me…? Do you know…?) мы задаём *сейчас* — время не сдвигается. Правильно: Do you know if the museum *is* open now?",
       "brief": "Нужно is."
      },
      {
       "s": "The officer inquired if I would stay long.",
       "ok": true,
       "why": "will → would, порядок прямой — всё верно.",
       "brief": "if I would stay."
      },
      {
       "s": "Mum asked if I will be late.",
       "ok": false,
       "why": "После asked / wanted to know / wondered время сдвигается на шаг назад. Правильно: Mum asked if I *would* be late.",
       "brief": "Нужно would."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "Порядок прямой везде; время сдвигается только в пересказе.",
      "rows": [
       {
        "s": "He asked what I was reading.",
        "ok": true,
        "why": "am reading → was reading, порядок прямой — всё верно.",
        "brief": "what I was reading."
       },
       {
        "s": "Do you know where the bus stop is?",
        "ok": true,
        "why": "Вежливый вопрос: прямой порядок, is не сдвигается — всё верно.",
        "brief": "where the bus stop is."
       },
       {
        "s": "Could you tell me how much is this?",
        "ok": false,
        "why": "Порядок слов прямой: сначала *кто*, потом *глагол*. Правильно: Could you tell me how much *this is*?",
        "brief": "Нужно this is."
       },
       {
        "s": "She wondered why I have left early.",
        "ok": false,
        "why": "После asked / wanted to know / wondered время сдвигается на шаг назад. Правильно: She wondered why I *had* left early.",
        "brief": "Нужно had left."
       },
       {
        "s": "Dad wanted to know if I had seen his keys.",
        "ok": true,
        "why": "have seen → had seen, порядок прямой — всё верно.",
        "brief": "if I had seen."
       },
       {
        "s": "The guide asked if we are ready now.",
        "ok": false,
        "why": "После asked / wanted to know / wondered время сдвигается на шаг назад. Правильно: The guide asked if we *were* ready *then*.",
        "brief": "Нужно were … then."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Вопрос пересказывают глаголами asked, wondered, wanted to know, inquired.",
   "items": [
    {
     "q": "Четыре глагола вводят пересказ вопроса. Какой лишний?",
     "cards": [
      {
       "t": "told",
       "ok": true,
       "why": "*told* — «сказал, велел»: им пересказывают утверждения и приказы, а не вопросы."
      },
      {
       "t": "asked",
       "why": "*asked* — «спросил»: вводит пересказ вопроса."
      },
      {
       "t": "wondered",
       "why": "*wondered* — «задумался, интересно было»: вводит пересказ вопроса."
      },
      {
       "t": "wanted to know",
       "why": "*wanted to know* — «хотел узнать»: вводит пересказ вопроса."
      },
      {
       "t": "inquired",
       "why": "*inquired* — «осведомился»: вводит пересказ вопроса."
      }
     ],
     "why": "asked, wondered, wanted to know, inquired — пересказ вопроса; told — нет.",
     "retry": {
      "q": "Три начала — вежливый вопрос, одно — пересказ. Какое лишнее?",
      "cards": [
       {
        "t": "He wanted to know…",
        "ok": true,
        "why": "*He wanted to know…* — это пересказ, а не вежливый вопрос: в нём время сдвигается."
       },
       {
        "t": "Could you tell me…?",
        "why": "*Could you tell me…?* — вежливый вопрос."
       },
       {
        "t": "Do you know…?",
        "why": "*Do you know…?* — вежливый вопрос."
       },
       {
        "t": "Can you tell me…?",
        "why": "*Can you tell me…?* — вежливый вопрос."
       }
      ],
      "why": "Could you tell me / Do you know / Can you tell me — вежливые вопросы; He wanted to know — пересказ."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Порядок слов прямой. В пересказе время сдвигается, в вежливом вопросе — нет. Одно слово лишнее.",
   "items": [
    {
     "ru": "Она поинтересовалась, где я провёл каникулы.",
     "words": [
      "She",
      "wondered",
      "where",
      "I",
      "had",
      "spent",
      "my",
      "holiday"
     ],
     "answer": "She wondered where I had spent my holiday.",
     "why": "where + *I had spent* — прямой порядок, Past Simple → Past Perfect.",
     "extra": [
      "did"
     ],
     "extraWhy": {
      "did": "did в пересказе пропадает; spent → *had spent*."
     },
     "wrong": [
      {
       "a": "She wondered where had I spent my holiday.",
       "why": "Порядок слов прямой: сначала *кто*, потом *глагол*."
      }
     ],
     "other": "Начни с She wondered where …",
     "retry": {
      "ru": "Он хотел узнать, буду ли я на вечеринке.",
      "words": [
       "He",
       "wanted",
       "to",
       "know",
       "if",
       "I",
       "would",
       "be",
       "at",
       "the",
       "party"
      ],
      "answer": "He wanted to know if I would be at the party.",
      "why": "wanted to know + if + *I would be* — прямой порядок, will → would.",
      "extra": [
       "will"
      ],
      "extraWhy": {
       "will": "will → *would* в пересказе."
      },
      "wrong": [
       {
        "a": "He wanted to know if would I be at the party.",
        "why": "Порядок слов прямой: сначала *кто*, потом *глагол*."
       }
      ],
      "other": "Начни с He wanted to know if …"
     }
    },
    {
     "ru": "Не подскажете, когда открывается музей?",
     "words": [
      "Could",
      "you",
      "tell",
      "me",
      "when",
      "the",
      "museum",
      "opens"
     ],
     "answer": "Could you tell me when the museum opens?",
     "why": "Вежливый вопрос: прямой порядок, opens не сдвигается.",
     "extra": [
      "does"
     ],
     "extraWhy": {
      "does": "В вежливом вопросе does пропадает: when the museum *opens*."
     },
     "wrong": [],
     "other": "Начни с Could you tell me when …",
     "retry": {
      "ru": "Вы не знаете, где вокзал?",
      "words": [
       "Do",
       "you",
       "know",
       "where",
       "the",
       "station",
       "is"
      ],
      "answer": "Do you know where the station is?",
      "why": "Вежливый вопрос: прямой порядок, is не сдвигается.",
      "extra": [
       "was"
      ],
      "extraWhy": {
       "was": "Вежливый вопрос (Could you tell me…? Do you know…?) мы задаём *сейчас* — время не сдвигается. Нужно *is*."
      },
      "wrong": [
       {
        "a": "Do you know where is the station?",
        "why": "Порядок слов прямой: сначала *кто*, потом *глагол*."
       }
      ],
      "other": "Начни с Do you know where …"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Вежливый вопрос — время как есть. Пересказ — сдвигаются время, слова места и this / these.",
   "items": [
    {
     "s": "Excuse me, could you tell me where the bus stop was? I'm lost.",
     "bad": 10,
     "fix": [
      "is"
     ],
     "why": "Вежливый вопрос (Could you tell me…? Do you know…?) мы задаём *сейчас* — время не сдвигается. where the bus stop *is*?",
     "wrong": [
      {
       "a": [
        "were"
       ],
       "why": "Остановка одна, и время не сдвигается: *is*."
      }
     ],
     "retry": {
      "s": "Do you know what time the bank opened tomorrow?",
      "bad": 7,
      "fix": [
       "opens",
       "will open"
      ],
      "why": "Вежливый вопрос (Could you tell me…? Do you know…?) мы задаём *сейчас* — время не сдвигается. what time the bank *opens* tomorrow?",
      "wrong": [
       {
        "a": [
         "open"
        ],
        "why": "Банк один — нужно -s: *opens*."
       }
      ]
     }
    },
    {
     "s": "He asked me if I will help him.",
     "bad": 5,
     "fix": [
      "would"
     ],
     "why": "После asked / wanted to know / wondered время сдвигается на шаг назад. will → *would*.",
     "wrong": [
      {
       "a": [
        "can"
       ],
       "why": "В вопросе было will → *would*."
      }
     ],
     "retry": {
      "s": "She wanted to know if I will be at home.",
      "bad": 6,
      "fix": [
       "would"
      ],
      "why": "После asked / wanted to know / wondered время сдвигается на шаг назад. will → *would*.",
      "wrong": [
       {
        "a": [
         "can"
        ],
        "why": "В вопросе было will → *would*."
       }
      ]
     }
    },
    {
     "s": "The officer asked if this was my bag.",
     "bad": 4,
     "fix": [
      "that"
     ],
     "why": "this → *that* в пересказе.",
     "wrong": [
      {
       "a": [
        "these"
       ],
       "why": "Сумка одна, а this меняется на *that*."
      }
     ],
     "retry": {
      "s": "He wanted to know why I was here.",
      "bad": 7,
      "fix": [
       "there"
      ],
      "why": "here → *there* в пересказе.",
      "wrong": [
       {
        "a": [
         "where"
        ],
        "why": "here меняется на *there*."
       }
      ]
     }
    }
   ]
  }
 ]
};
