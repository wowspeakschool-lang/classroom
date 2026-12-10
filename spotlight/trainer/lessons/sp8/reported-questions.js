/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-reported-questions",
 "grade": 8,
 "group": "10+",
 "module": "Module 6 · Culture Exchanges",
 "topic": "Reported Speech (questions)",
 "title": "Reported questions: He asked where I lived. She asked if I was ready.",
 "memo": {
  "rule": "Пересказываем вопрос? Порядок слов — как в обычном предложении: сначала *кто*, потом *что делает*. Без do/does/did и без «?» в конце.",
  "table": {
   "head": [
    "",
    "Вопрос",
    "Пересказ"
   ],
   "rows": [
    [
     "*what, where…*",
     "\"Where do you live?\"",
     "He asked {p:where} *I* {b:lived}.\nОн спросил, где я живу."
    ],
    [
     "*да / нет*",
     "\"Are you ready?\"",
     "She asked {p:if} *I* {b:was} ready.\nОна спросила, готов ли я."
    ],
    [
     "*да / нет*",
     "\"Can you swim?\"",
     "He asked {p:whether} *I* {b:could} swim.\nОн спросил, умею ли я плавать."
    ]
   ]
  },
  "tables": [
   {
    "title": "Порядок слов",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{g:Так}",
      "She asked where *the station* {b:was}.\nОна спросила, где вокзал."
     ],
     [
      "{r:Не так}",
      "She asked where was the station?"
     ],
     [
      "{r:Не так}",
      "He asked where did I live."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He asked where did I live.",
    "good": "He asked where I lived.",
    "why": "*did* пропадает, порядок прямой: where *I lived*."
   },
   {
    "bad": "She asked was I tired.",
    "good": "She asked if I was tired.",
    "why": "Вопрос «да / нет» → *if* или *whether*."
   },
   {
    "bad": "Tom asked what time it was?",
    "good": "Tom asked what time it was.",
    "why": "Это уже не вопрос — в конце точка."
   }
  ],
  "remember": "Вопрос «да / нет» → {p:if / whether} («ли»). Вопросительное слово ({p:where, what, when, why, how…}) остаётся тем же.",
  "note": "*please, well, oh* в пересказе пропадают. После asked время сдвигается на шаг назад: live → {b:lived}, is → {b:was}, can → {b:could}; you → I, your → my.",
  "examples": [
   {
    "en": "The passport officer asked me where I was from.",
    "ru": "Сотрудник паспортного контроля спросил меня, откуда я."
   },
   {
    "en": "My host mum asked if I liked British food.",
    "ru": "Мама в принимающей семье спросила, нравится ли мне британская еда."
   },
   {
    "en": "A tourist asked me what time the museum opened.",
    "ru": "Турист спросил меня, во сколько открывается музей."
   },
   {
    "en": "Sam asked whether we could take the ferry.",
    "ru": "Сэм спросил, можем ли мы поехать на пароме."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "if / whether или то же слово?",
   "hint": "Вопрос начинается с where, what, when, why, how…? Это слово и останется. Вопрос «да / нет» (Are…? Can…? Do…?) → if / whether.",
   "items": [
    {
     "cols": [
      "Пересказ с if / whether",
      "То же вопросительное слово"
     ],
     "cards": [
      {
       "t": "Are you hungry?",
       "c": 0,
       "why": "Ответ «да / нет» → asked *if* I was hungry."
      },
      {
       "t": "Can you speak Spanish?",
       "c": 0,
       "why": "Ответ «да / нет» → asked *if* I could speak Spanish."
      },
      {
       "t": "Do you like spicy food?",
       "c": 0,
       "why": "Ответ «да / нет» → asked *if* I liked spicy food."
      },
      {
       "t": "Where is the museum?",
       "c": 1,
       "why": "Есть *where* → asked *where* the museum was."
      },
      {
       "t": "What time does the bus leave?",
       "c": 1,
       "why": "Есть *what time* → asked *what time* the bus left."
      },
      {
       "t": "Why are you laughing?",
       "c": 1,
       "why": "Есть *why* → asked *why* I was laughing."
      }
     ],
     "why": "Вопросы «да / нет» пересказываем с if / whether, остальные — с тем же вопросительным словом.",
     "retry": {
      "cols": [
       "Пересказ с if / whether",
       "То же вопросительное слово"
      ],
      "cards": [
       {
        "t": "Is the castle open today?",
        "c": 0,
        "why": "Ответ «да / нет» → asked *if* the castle was open."
       },
       {
        "t": "Have you got a ticket?",
        "c": 0,
        "why": "Ответ «да / нет» → asked *if* I had a ticket."
       },
       {
        "t": "Does your sister play tennis?",
        "c": 0,
        "why": "Ответ «да / нет» → asked *if* my sister played tennis."
       },
       {
        "t": "How old is your brother?",
        "c": 1,
        "why": "Есть *how old* → asked *how old* my brother was."
       },
       {
        "t": "Who is that boy?",
        "c": 1,
        "why": "Есть *who* → asked *who* that boy was."
       },
       {
        "t": "When does the concert start?",
        "c": 1,
        "why": "Есть *when* → asked *when* the concert started."
       }
      ],
      "why": "Вопросы «да / нет» пересказываем с if / whether, остальные — с тем же вопросительным словом."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери пересказ",
   "hint": "Порядок прямой: кто + глагол. do/did, please, oh пропадают. «Да / нет» → if / whether.",
   "items": [
    {
     "q": "\"Where do you live?\" → Mrs Brown asked me where ___.",
     "opts": [
      {
       "t": "I lived",
       "ok": true,
       "why": "Прямой порядок: where *I lived*. do пропадает."
      },
      {
       "t": "did I live",
       "why": "*do / does / did* в пересказе вопроса пропадают, порядок слов — как в обычном предложении."
      },
      {
       "t": "do I live",
       "why": "*do / does / did* в пересказе вопроса пропадают, порядок слов — как в обычном предложении."
      }
     ],
     "retry": {
      "q": "\"Where do you go to school?\" → The man asked me where ___ to school.",
      "opts": [
       {
        "t": "I went",
        "ok": true,
        "why": "Прямой порядок: where *I went*. do пропадает."
       },
       {
        "t": "did I go",
        "why": "*do / does / did* в пересказе вопроса пропадают, порядок слов — как в обычном предложении."
       },
       {
        "t": "do I go",
        "why": "*do / does / did* в пересказе вопроса пропадают, порядок слов — как в обычном предложении."
       }
      ]
     }
    },
    {
     "q": "\"Are you tired?\" → Mark asked me ___ I was tired.",
     "opts": [
      {
       "t": "if",
       "ok": true,
       "why": "Вопрос «да / нет» в пересказе начинается с *if* или *whether* («ли»)."
      },
      {
       "t": "that",
       "why": "*that* — для пересказа утверждений. Вопрос «да / нет» → *if* или *whether*."
      },
      {
       "t": "are",
       "why": "Вопросительного порядка в пересказе нет. Вопрос «да / нет» → *if* I was tired."
      }
     ],
     "retry": {
      "q": "\"Are you cold?\" → Grandma asked me ___ I was cold.",
      "opts": [
       {
        "t": "whether",
        "ok": true,
        "why": "Вопрос «да / нет» в пересказе начинается с *if* или *whether* («ли»)."
       },
       {
        "t": "that",
        "why": "*that* — для пересказа утверждений. Вопрос «да / нет» → *if* или *whether*."
       },
       {
        "t": "what",
        "why": "*what* — «что». Бабушка спрашивала «да / нет» — нужно *whether* или *if*."
       }
      ]
     }
    },
    {
     "q": "\"What time is it, please?\" → A tourist asked me what time ___.",
     "opts": [
      {
       "t": "it was",
       "ok": true,
       "why": "Прямой порядок: what time *it was*. please пропадает."
      },
      {
       "t": "was it",
       "why": "В пересказе порядок слов прямой: сначала *кто*, потом *глагол* — как в обычном предложении."
      },
      {
       "t": "please it was",
       "why": "*please* в пересказе пропадает: what time *it was*."
      }
     ],
     "retry": {
      "q": "\"Oh, where is the toilet?\" → A little boy asked me where ___.",
      "opts": [
       {
        "t": "the toilet was",
        "ok": true,
        "why": "Прямой порядок: where *the toilet was*. oh пропадает."
       },
       {
        "t": "was the toilet",
        "why": "В пересказе порядок слов прямой: сначала *кто*, потом *глагол* — как в обычном предложении."
       },
       {
        "t": "oh the toilet was",
        "why": "*oh* в пересказе пропадает: where *the toilet was*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Собеседование на программу обмена",
   "hint": "Прямой порядок слов (кто + глагол), без do/did. Вопрос «да / нет» → if / whether.",
   "items": [
    {
     "names": [
      "Nina",
      "Jake"
     ],
     "scene": "Нина рассказывает Джейку, о чём её спрашивали на собеседовании на программу обмена.",
     "lines": [
      {
       "who": 1,
       "t": "How was the interview for the exchange programme?"
      },
      {
       "who": 0,
       "t": "Fine! First, they asked me where ___ from.",
       "opts": [
        {
         "t": "I was",
         "ok": true,
         "why": "Прямой порядок: where *I was* from."
        },
        {
         "t": "was I",
         "why": "В пересказе порядок слов прямой: сначала *кто*, потом *глагол* — как в обычном предложении."
        },
        {
         "t": "am I",
         "why": "В пересказе порядок слов прямой: сначала *кто*, потом *глагол* — как в обычном предложении. И после asked: am → *was*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Easy! What else?"
      },
      {
       "who": 0,
       "t": "They asked me ___ I could speak any other languages.",
       "opts": [
        {
         "t": "if",
         "ok": true,
         "why": "Вопрос «да / нет» в пересказе начинается с *if* или *whether* («ли»)."
        },
        {
         "t": "that",
         "why": "*that* — для пересказа утверждений. Вопрос «да / нет» → *if*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And can you?"
      },
      {
       "who": 0,
       "t": "A little French. Then a woman asked why ___ to visit Britain.",
       "opts": [
        {
         "t": "I wanted",
         "ok": true,
         "why": "Прямой порядок: why *I wanted*. do пропадает."
        },
        {
         "t": "did I want",
         "why": "*do / does / did* в пересказе вопроса пропадают, порядок слов — как в обычном предложении."
        },
        {
         "t": "do I want",
         "why": "*do / does / did* в пересказе вопроса пропадают, порядок слов — как в обычном предложении."
        }
       ]
      },
      {
       "who": 1,
       "t": "What did you say?"
      },
      {
       "who": 0,
       "t": "That I love British culture! At the end she asked ___ I had any questions.",
       "opts": [
        {
         "t": "whether",
         "ok": true,
         "why": "Вопрос «да / нет» в пересказе начинается с *if* или *whether* («ли»)."
        },
        {
         "t": "what",
         "why": "*what* — «что». Она спрашивала «есть ли вопросы» — это «да / нет»: *whether* или *if*."
        },
        {
         "t": "that",
         "why": "*that* — для пересказа утверждений. Вопрос «да / нет» → *whether* или *if*."
        }
       ]
      }
     ],
     "why": "asked where I was from; asked if I could speak…; asked why I wanted…; asked whether I had…",
     "retry": {
      "names": [
       "Ella",
       "Max"
      ],
      "scene": "Макс прилетел в Лондон и рассказывает Элле, о чём его спрашивали на паспортном контроле.",
      "lines": [
       {
        "who": 0,
        "t": "Was passport control difficult?"
       },
       {
        "who": 1,
        "t": "Not really. The officer asked me how long ___ going to stay.",
        "opts": [
         {
          "t": "I was",
          "ok": true,
          "why": "Прямой порядок: how long *I was* going to stay."
         },
         {
          "t": "was I",
          "why": "В пересказе порядок слов прямой: сначала *кто*, потом *глагол* — как в обычном предложении."
         },
         {
          "t": "am I",
          "why": "В пересказе порядок слов прямой: сначала *кто*, потом *глагол* — как в обычном предложении. И после asked: am → *was*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did he check your bag?"
       },
       {
        "who": 1,
        "t": "Yes. He asked me ___ I had any food in it.",
        "opts": [
         {
          "t": "if",
          "ok": true,
          "why": "Вопрос «да / нет» в пересказе начинается с *if* или *whether* («ли»)."
         },
         {
          "t": "that",
          "why": "*that* — для пересказа утверждений. Вопрос «да / нет» → *if*."
         },
         {
          "t": "did",
          "why": "*do / does / did* в пересказе вопроса пропадают, порядок слов — как в обычном предложении. Вопрос «да / нет» → *if*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did you?"
       },
       {
        "who": 1,
        "t": "Just a sandwich! Then he asked where ___.",
        "opts": [
         {
          "t": "I was staying",
          "ok": true,
          "why": "Прямой порядок: where *I was staying*."
         },
         {
          "t": "was I staying",
          "why": "В пересказе порядок слов прямой: сначала *кто*, потом *глагол* — как в обычном предложении."
         },
         {
          "t": "do I stay",
          "why": "*do / does / did* в пересказе вопроса пропадают, порядок слов — как в обычном предложении."
         }
        ]
       },
       {
        "who": 0,
        "t": "Anything else?"
       },
       {
        "who": 1,
        "t": "He asked ___ I was travelling alone.",
        "opts": [
         {
          "t": "whether",
          "ok": true,
          "why": "Вопрос «да / нет» в пересказе начинается с *if* или *whether* («ли»)."
         },
         {
          "t": "what",
          "why": "*what* — «что». Он спрашивал «один ли я» — это «да / нет»: *whether* или *if*."
         }
        ]
       }
      ],
      "why": "asked how long I was going to stay; asked if I had…; asked where I was staying; asked whether I was travelling…"
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи вопрос",
   "say": "Напиши пересказ целым предложением, в конце — точка.",
   "hint": "Вопросительное слово остаётся, «да / нет» → if / whether. Порядок прямой, do/did и oh/well пропадают. Время — на шаг назад, местоимения — по смыслу.",
   "items": [
    {
     "src": "\"Where is the bus station?\"",
     "task": "Перескажи, начни с A tourist asked me …",
     "answers": [
      "A tourist asked me where the bus station was."
     ],
     "why": "Слово where остаётся, порядок прямой: where *the bus station was*.",
     "wrong": [
      {
       "a": [
        "A tourist asked me where was the bus station.",
        "A tourist asked me where was the bus station?"
       ],
       "why": "В пересказе порядок слов прямой: сначала *кто*, потом *глагол* — как в обычном предложении. where the bus station was."
      },
      {
       "a": [
        "A tourist asked me where the bus station is."
       ],
       "why": "После asked время сдвигается назад: is → *was*."
      }
     ],
     "other": "Схема: A tourist asked me where + the bus station + was.",
     "retry": {
      "src": "\"Where is the nearest bank?\"",
      "task": "Перескажи, начни с A woman asked me …",
      "answers": [
       "A woman asked me where the nearest bank was."
      ],
      "why": "Слово where остаётся, порядок прямой: where *the nearest bank was*.",
      "wrong": [
       {
        "a": [
         "A woman asked me where was the nearest bank.",
         "A woman asked me where was the nearest bank?"
        ],
        "why": "В пересказе порядок слов прямой: сначала *кто*, потом *глагол* — как в обычном предложении. where the nearest bank was."
       },
       {
        "a": [
         "A woman asked me where the nearest bank is."
        ],
        "why": "После asked время сдвигается назад: is → *was*."
       }
      ],
      "other": "Схема: A woman asked me where + the nearest bank + was."
     }
    },
    {
     "src": "\"Do you speak English?\"",
     "task": "Перескажи, начни с The guide asked me …",
     "answers": [
      "The guide asked me if I spoke English.",
      "The guide asked me whether I spoke English."
     ],
     "why": "Вопрос «да / нет» → *if / whether*; do пропадает, speak → spoke; you → I.",
     "wrong": [
      {
       "a": [
        "The guide asked me do I speak English.",
        "The guide asked me did I speak English.",
        "The guide asked me if did I speak English.",
        "The guide asked me if do I speak English."
       ],
       "why": "*do / does / did* в пересказе вопроса пропадают, порядок слов — как в обычном предложении. Нужно: if I spoke English."
      },
      {
       "a": [
        "The guide asked me if I speak English.",
        "The guide asked me whether I speak English."
       ],
       "why": "После asked время сдвигается назад: speak → *spoke*."
      },
      {
       "a": [
        "The guide asked me if you spoke English.",
        "The guide asked me whether you spoke English."
       ],
       "why": "Гид спрашивал *меня* — you → *I*."
      }
     ],
     "other": "Схема: The guide asked me if + I + spoke English.",
     "retry": {
      "src": "\"Do you like British food?\"",
      "task": "Перескажи, начни с My host mum asked me …",
      "answers": [
       "My host mum asked me if I liked British food.",
       "My host mum asked me whether I liked British food."
      ],
      "why": "Вопрос «да / нет» → *if / whether*; do пропадает, like → liked; you → I.",
      "wrong": [
       {
        "a": [
         "My host mum asked me do I like British food.",
         "My host mum asked me did I like British food.",
         "My host mum asked me if did I like British food.",
         "My host mum asked me if do I like British food."
        ],
        "why": "*do / does / did* в пересказе вопроса пропадают, порядок слов — как в обычном предложении. Нужно: if I liked British food."
       },
       {
        "a": [
         "My host mum asked me if I like British food.",
         "My host mum asked me whether I like British food."
        ],
        "why": "После asked время сдвигается назад: like → *liked*."
       },
       {
        "a": [
         "My host mum asked me if you liked British food.",
         "My host mum asked me whether you liked British food."
        ],
        "why": "Она спрашивала *меня* — you → *I*."
       }
      ],
      "other": "Схема: My host mum asked me if + I + liked British food."
     }
    },
    {
     "src": "\"Oh, can you help me?\"",
     "task": "Перескажи, начни с The old man asked me …",
     "answers": [
      "The old man asked me if I could help him.",
      "The old man asked me whether I could help him."
     ],
     "why": "«Да / нет» → *if / whether*; oh пропадает; can → could; you → I, me → him.",
     "wrong": [
      {
       "a": [
        "The old man asked me oh if I could help him.",
        "The old man asked me oh whether I could help him."
       ],
       "why": "*oh* в пересказе пропадает."
      },
      {
       "a": [
        "The old man asked me could I help him.",
        "The old man asked me can I help him."
       ],
       "why": "Вопрос «да / нет» в пересказе начинается с *if* или *whether* («ли»). Порядок прямой: if *I could* help him."
      },
      {
       "a": [
        "The old man asked me if I could help me.",
        "The old man asked me whether I could help me."
       ],
       "why": "Помочь нужно было *ему* — me → *him*."
      }
     ],
     "other": "Схема: The old man asked me if + I + could help him.",
     "retry": {
      "src": "\"Well, can you show me the way?\"",
      "task": "Перескажи, начни с A girl asked me …",
      "answers": [
       "A girl asked me if I could show her the way.",
       "A girl asked me whether I could show her the way."
      ],
      "why": "«Да / нет» → *if / whether*; well пропадает; can → could; you → I, me → her.",
      "wrong": [
       {
        "a": [
         "A girl asked me well if I could show her the way.",
         "A girl asked me well whether I could show her the way."
        ],
        "why": "*well* в пересказе пропадает."
       },
       {
        "a": [
         "A girl asked me could I show her the way.",
         "A girl asked me can I show her the way."
        ],
        "why": "Вопрос «да / нет» в пересказе начинается с *if* или *whether* («ли»). Порядок прямой: if *I could* show her the way."
       },
       {
        "a": [
         "A girl asked me if I could show me the way.",
         "A girl asked me whether I could show me the way."
        ],
        "why": "Дорогу нужно было показать *ей* — me → *her*."
       }
      ],
      "other": "Схема: A girl asked me if + I + could show her the way."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Вопрос начинается с вопросительного слова — оно и останется. Вопрос «да / нет» — получит if / whether.",
   "items": [
    {
     "q": "Четыре вопроса в пересказе сохранят своё вопросительное слово, а один получит if. Какой?",
     "cards": [
      {
       "t": "Is the bus late?",
       "ok": true,
       "why": "Это вопрос «да / нет» — в пересказе *if*: asked if the bus was late."
      },
      {
       "t": "Where is the museum?",
       "why": "Слово *where* останется: asked where the museum was."
      },
      {
       "t": "What's your name?",
       "why": "Слово *what* останется: asked what my name was."
      },
      {
       "t": "When does the shop open?",
       "why": "Слово *when* останется: asked when the shop opened."
      },
      {
       "t": "How old are you?",
       "why": "Слово *how old* останется: asked how old I was."
      }
     ],
     "why": "Вопросы с where, what, when, how сохраняют это слово, вопрос «да / нет» получает if / whether.",
     "retry": {
      "q": "Четыре вопроса в пересказе сохранят своё вопросительное слово, а один получит if. Какой?",
      "cards": [
       {
        "t": "Can you swim?",
        "ok": true,
        "why": "Это вопрос «да / нет» — в пересказе *if*: asked if I could swim."
       },
       {
        "t": "Why are you late?",
        "why": "Слово *why* останется: asked why I was late."
       },
       {
        "t": "Who is that girl?",
        "why": "Слово *who* останется: asked who that girl was."
       },
       {
        "t": "Where do you live?",
        "why": "Слово *where* останется: asked where I lived."
       },
       {
        "t": "What time is it?",
        "why": "Слово *what time* останется: asked what time it was."
       }
      ],
      "why": "Вопросы с why, who, where, what сохраняют это слово, вопрос «да / нет» получает if / whether."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери пересказ",
   "hint": "Порядок прямой: кто + глагол. Одно слово лишнее.",
   "items": [
    {
     "ru": "Он спросил меня, чего я хочу.",
     "words": [
      "He",
      "asked",
      "me",
      "what",
      "I",
      "wanted"
     ],
     "answer": "He asked me what I wanted.",
     "why": "what + *I wanted* — прямой порядок, без did.",
     "extra": [
      "did"
     ],
     "extraWhy": {
      "did": "*do / does / did* в пересказе вопроса пропадают, порядок слов — как в обычном предложении."
     },
     "wrong": [
      {
       "a": "He asked me what wanted I.",
       "why": "В пересказе порядок слов прямой: сначала *кто*, потом *глагол* — как в обычном предложении."
      }
     ],
     "other": "Начни с He asked me what …",
     "retry": {
      "ru": "Гид спросил, откуда мы.",
      "words": [
       "The",
       "guide",
       "asked",
       "where",
       "we",
       "were",
       "from"
      ],
      "answer": "The guide asked where we were from.",
      "why": "where + *we were* from — прямой порядок.",
      "extra": [
       "are"
      ],
      "extraWhy": {
       "are": "После asked время сдвигается назад: are → *were*."
      },
      "wrong": [
       {
        "a": "The guide asked where were we from.",
        "why": "В пересказе порядок слов прямой: сначала *кто*, потом *глагол* — как в обычном предложении."
       }
      ],
      "other": "Начни с The guide asked where …"
     }
    },
    {
     "ru": "Она спросила, нравится ли мне Лондон.",
     "words": [
      "She",
      "asked",
      "if",
      "I",
      "liked",
      "London"
     ],
     "answer": "She asked if I liked London.",
     "why": "Вопрос «да / нет» → *if*; порядок прямой: if *I liked* London.",
     "extra": [
      "do"
     ],
     "extraWhy": {
      "do": "*do / does / did* в пересказе вопроса пропадают, порядок слов — как в обычном предложении."
     },
     "wrong": [
      {
       "a": "She asked if liked I London.",
       "why": "В пересказе порядок слов прямой: сначала *кто*, потом *глагол* — как в обычном предложении."
      }
     ],
     "other": "Начни с She asked if …",
     "retry": {
      "ru": "Учитель спросил, готовы ли мы.",
      "words": [
       "The",
       "teacher",
       "asked",
       "if",
       "we",
       "were",
       "ready"
      ],
      "answer": "The teacher asked if we were ready.",
      "why": "Вопрос «да / нет» → *if*; порядок прямой: if *we were* ready.",
      "extra": [
       "are"
      ],
      "extraWhy": {
       "are": "После asked время сдвигается назад: are → *were*."
      },
      "wrong": [
       {
        "a": "The teacher asked if were we ready.",
        "why": "В пересказе порядок слов прямой: сначала *кто*, потом *глагол* — как в обычном предложении."
       }
      ],
      "other": "Начни с The teacher asked if …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Прямой порядок слов, без do/did. «Да / нет» → if / whether. В конце точка.",
   "items": [
    {
     "q": "Правильно ли пересказан вопрос?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "Прямой порядок слов; «да / нет» → if / whether.",
     "rows": [
      {
       "s": "She asked me where I lived.",
       "ok": true,
       "why": "Прямой порядок: where *I lived* — всё верно.",
       "brief": "where I lived."
      },
      {
       "s": "He asked me where did I live.",
       "ok": false,
       "why": "*do / does / did* в пересказе вопроса пропадают, порядок слов — как в обычном предложении. Правильно: He asked me where *I lived*.",
       "brief": "Нужно where I lived."
      },
      {
       "s": "Mum asked if I was hungry.",
       "ok": true,
       "why": "«Да / нет» → *if*, порядок прямой — всё верно.",
       "brief": "if I was hungry."
      },
      {
       "s": "The guide asked were we tired.",
       "ok": false,
       "why": "Вопрос «да / нет» в пересказе начинается с *if* или *whether* («ли»). Правильно: The guide asked *if we were* tired.",
       "brief": "Нужно if we were."
      },
      {
       "s": "Tom asked whether I could swim.",
       "ok": true,
       "why": "«Да / нет» → *whether*, порядок прямой — всё верно.",
       "brief": "whether I could swim."
      },
      {
       "s": "She asked what time was it.",
       "ok": false,
       "why": "В пересказе порядок слов прямой: сначала *кто*, потом *глагол* — как в обычном предложении. Правильно: She asked what time *it was*.",
       "brief": "Нужно it was."
      }
     ],
     "retry": {
      "q": "Правильно ли пересказан вопрос?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "Прямой порядок слов; «да / нет» → if / whether.",
      "rows": [
       {
        "s": "He asked me what my name was.",
        "ok": true,
        "why": "Прямой порядок: what *my name was* — всё верно.",
        "brief": "what my name was."
       },
       {
        "s": "She asked where was the bus stop.",
        "ok": false,
        "why": "В пересказе порядок слов прямой: сначала *кто*, потом *глагол* — как в обычном предложении. Правильно: She asked where *the bus stop was*.",
        "brief": "Нужно the bus stop was."
       },
       {
        "s": "Dad asked if I liked the film.",
        "ok": true,
        "why": "«Да / нет» → *if*, порядок прямой — всё верно.",
        "brief": "if I liked."
       },
       {
        "s": "The teacher asked did we understand.",
        "ok": false,
        "why": "*do / does / did* в пересказе вопроса пропадают, порядок слов — как в обычном предложении. Правильно: The teacher asked *if we understood*.",
        "brief": "Нужно if we understood."
       },
       {
        "s": "Kate asked why I was sad.",
        "ok": true,
        "why": "Слово *why* осталось, порядок прямой — всё верно.",
        "brief": "why I was sad."
       },
       {
        "s": "He asked me that I wanted some tea.",
        "ok": false,
        "why": "*that* — для утверждений. Правильно: He asked me *if* I wanted some tea.",
        "brief": "Нужно if."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши слово",
   "say": "Впиши одно слово.",
   "hint": "«Да / нет» → if / whether. do/does пропадают, глагол — на шаг назад: can → could, like → liked.",
   "items": [
    {
     "q": "\"Is the museum open on Sundays?\" → She asked ___ the museum was open on Sundays.",
     "answers": [
      "if",
      "whether"
     ],
     "why": "Вопрос «да / нет» в пересказе начинается с *if* или *whether* («ли»).",
     "wrong": [
      {
       "a": [
        "that"
       ],
       "why": "*that* — для пересказа утверждений. Нужно *if* или *whether*."
      },
      {
       "a": [
        "is",
        "was"
       ],
       "why": "Вопросительного порядка в пересказе нет. Нужно *if* или *whether*."
      }
     ],
     "other": "Нужно одно слово со значением «ли».",
     "retry": {
      "q": "\"Is the hotel near the beach?\" → Dad asked ___ the hotel was near the beach.",
      "answers": [
       "if",
       "whether"
      ],
      "why": "Вопрос «да / нет» в пересказе начинается с *if* или *whether* («ли»).",
      "wrong": [
       {
        "a": [
         "that"
        ],
        "why": "*that* — для пересказа утверждений. Нужно *if* или *whether*."
       },
       {
        "a": [
         "is",
         "was"
        ],
        "why": "Вопросительного порядка в пересказе нет. Нужно *if* или *whether*."
       }
      ],
      "other": "Нужно одно слово со значением «ли»."
     }
    },
    {
     "q": "\"When does the film start?\" → Kate asked when the film ___.",
     "answers": [
      "started"
     ],
     "why": "does пропадает, а глагол после asked сдвигается назад: start → *started*.",
     "wrong": [
      {
       "a": [
        "does start",
        "did start",
        "start"
       ],
       "why": "*do / does / did* в пересказе вопроса пропадают, порядок слов — как в обычном предложении. Нужно *started*."
      },
      {
       "a": [
        "starts"
       ],
       "why": "После asked время сдвигается назад: starts → *started*."
      }
     ],
     "other": "Нужно одно слово — глагол в прошедшем времени.",
     "retry": {
      "q": "\"What time does the shop open?\" → I asked what time the shop ___.",
      "answers": [
       "opened"
      ],
      "why": "does пропадает, а глагол после asked сдвигается назад: open → *opened*.",
      "wrong": [
       {
        "a": [
         "does open",
         "did open",
         "open"
        ],
        "why": "*do / does / did* в пересказе вопроса пропадают, порядок слов — как в обычном предложении. Нужно *opened*."
       },
       {
        "a": [
         "opens"
        ],
        "why": "После asked время сдвигается назад: opens → *opened*."
       }
      ],
      "other": "Нужно одно слово — глагол в прошедшем времени."
     }
    },
    {
     "q": "\"Where are my glasses?\" → Grandpa asked where his glasses ___.",
     "answers": [
      "were"
     ],
     "why": "Порядок прямой: his glasses *were*; are → were.",
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "После asked время сдвигается назад: are → *were*."
      },
      {
       "a": [
        "was"
       ],
       "why": "glasses — очки, это множественное число: *were*."
      }
     ],
     "other": "Нужно одно слово — форма be.",
     "retry": {
      "q": "\"Where is your umbrella?\" → Mum asked me where my umbrella ___.",
      "answers": [
       "was"
      ],
      "why": "Порядок прямой: my umbrella *was*; is → was.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "После asked время сдвигается назад: is → *was*."
       },
       {
        "a": [
         "were"
        ],
        "why": "Зонт один — *was*."
       }
      ],
      "other": "Нужно одно слово — форма be."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где начинается пересказанный вопрос?",
   "hint": "Пересказ вопроса начинается с вопросительного слова (where, why, who, how…) или с if / whether. that — это пересказ утверждения.",
   "items": [
    {
     "text": "At the airport a man asked me where I was from. Then he asked if I had a pen. My little brother asked why the plane was so big and whether it could fly over the sea. I told him that it could.",
     "ok": [
      7,
      14,
      23,
      30
     ],
     "notes": {
      "40": "*that* — это пересказ утверждения (I told him that…), а не вопроса.",
      "5": "*asked* — «спросил». Сам пересказ вопроса начинается со следующего слова."
     },
     "task": "Нажми на все слова, с которых начинается пересказанный вопрос: вопросительное слово, if или whether.",
     "why": "Пересказанные вопросы начинаются с where, if, why, whether. that — для утверждений.",
     "retry": {
      "text": "Our guide asked who wanted an ice cream. Then she asked if we were tired. Sam asked how old the castle was and whether a king lived there. The guide said that the castle was very old.",
      "ok": [
       3,
       11,
       17,
       23
      ],
      "notes": {
       "31": "*that* — это пересказ утверждения (said that…), а не вопроса.",
       "2": "*asked* — «спросила». Сам пересказ вопроса начинается со следующего слова."
      },
      "task": "Нажми на все слова, с которых начинается пересказанный вопрос: вопросительное слово, if или whether.",
      "why": "Пересказанные вопросы начинаются с who, if, how, whether. that — для утверждений."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Вопрос «да / нет» → if / whether. Вопрос с where, when… — то же слово.",
   "items": [
    {
     "s": "Mum asked me that I was hungry.",
     "bad": 3,
     "fix": [
      "if",
      "whether"
     ],
     "why": "Вопрос «да / нет» → *if* или *whether*.",
     "wrong": [
      {
       "a": [
        "what"
       ],
       "why": "*what* — «что». Мама спрашивала «голоден ли я» — нужно *if*."
      }
     ],
     "retry": {
      "s": "The teacher asked us that we were ready.",
      "bad": 4,
      "fix": [
       "if",
       "whether"
      ],
      "why": "Вопрос «да / нет» → *if* или *whether*.",
      "wrong": [
       {
        "a": [
         "what"
        ],
        "why": "*what* — «что». Учитель спрашивал «готовы ли мы» — нужно *if*."
       }
      ]
     }
    },
    {
     "s": "\"Where is the hotel?\" → She asked if the hotel was.",
     "bad": 7,
     "fix": [
      "where"
     ],
     "why": "Вопрос с *where* — в пересказе остаётся *where*.",
     "wrong": [
      {
       "a": [
        "whether",
        "that"
       ],
       "why": "В вопросе было слово *where* — оно и остаётся в пересказе."
      }
     ],
     "retry": {
      "s": "\"When does the train leave?\" → He asked if the train left.",
      "bad": 8,
      "fix": [
       "when"
      ],
      "why": "Вопрос с *when* — в пересказе остаётся *when*.",
      "wrong": [
       {
        "a": [
         "whether",
         "that"
        ],
        "why": "В вопросе было слово *when* — оно и остаётся в пересказе."
       }
      ]
     }
    },
    {
     "s": "\"Do you like tea?\" → He asked what I liked tea.",
     "bad": 7,
     "fix": [
      "if",
      "whether"
     ],
     "why": "Это вопрос «да / нет» (Do you…?) → *if* или *whether*.",
     "wrong": [
      {
       "a": [
        "that"
       ],
       "why": "*that* — для утверждений. Вопрос «да / нет» → *if*."
      }
     ],
     "retry": {
      "s": "\"Can you ski?\" → She asked how I could ski.",
      "bad": 6,
      "fix": [
       "if",
       "whether"
      ],
      "why": "Это вопрос «да / нет» (Can you…?) → *if* или *whether*.",
      "wrong": [
       {
        "a": [
         "that"
        ],
        "why": "*that* — для утверждений. Вопрос «да / нет» → *if*."
       }
      ]
     }
    }
   ]
  }
 ]
};
