/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-exclamations",
 "grade": 9,
 "group": "10+",
 "module": "Module 1 · Celebrations",
 "topic": "Exclamations",
 "title": "How beautiful! What a day! — восклицания",
 "memo": {
  "rule": "Восклицание — «Какой…!», «Как…!». Слово выбираем по тому, что идёт дальше: *прилагательное / наречие* — {b:How}, *существительное* — {o:What}.",
  "table": {
   "head": [
    "Что дальше",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "прилагательное или наречие",
     "{b:How} + прил. / нареч.!",
     "{b:How} tall she is!\nКакая она высокая!"
    ],
    [
     "одна вещь, её можно посчитать",
     "{o:What a / an} (+ прил.) + сущ.!",
     "{o:What a} great party!\nКакая классная вечеринка!"
    ],
    [
     "много вещей",
     "{o:What} (+ прил.) + сущ.!\n*без a*",
     "{o:What} lovely costumes!\nКакие красивые костюмы!"
    ],
    [
     "то, что не считаем: weather, fun, music, food, news",
     "{o:What} (+ прил.) + сущ.!\n*без a*",
     "{o:What} horrible weather!\nКакая ужасная погода!"
    ],
    [
     "«Ну разве не…!»",
     "{p:Isn't it} + прил. …!",
     "{p:Isn't it} great to be here!\nКак же здорово быть здесь!"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "What a horrible weather!",
    "good": "What horrible weather!",
    "why": "*weather* не считаем — без *a*."
   },
   {
    "bad": "How a beautiful day!",
    "good": "What a beautiful day!",
    "why": "Есть существительное (*day*) — нужно *What a*."
   },
   {
    "bad": "How tall is she!",
    "good": "How tall she is!",
    "why": "В восклицании порядок как в обычном предложении: *she is*."
   }
  ],
  "remember": "После {b:How} — прилагательное или наречие. После {o:What} — существительное: с *a / an*, если вещь одна и её можно посчитать. Перед гласным звуком — *an*: What *an* amazing day!",
  "note": "*Isn't it great…!* похоже на вопрос, но это восклицание: ответа не ждут, в конце — «!».",
  "examples": [
   {
    "en": "What a wonderful celebration!",
    "ru": "Какой чудесный праздник!"
   },
   {
    "en": "What colourful lanterns!",
    "ru": "Какие яркие фонарики!"
   },
   {
    "en": "How beautifully she sings!",
    "ru": "Как красиво она поёт!"
   },
   {
    "en": "What great fun!",
    "ru": "Как же весело!"
   },
   {
    "en": "Isn't it lovely to see the whole family together!",
    "ru": "Как же приятно видеть всю семью вместе!"
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "How, What a или What?",
   "say": "Какое слово нужно в начале каждого восклицания? Разложи по столбикам.",
   "hint": "Посмотри, что идёт дальше. Прилагательное или наречие без существительного — How. Одна вещь, которую можно посчитать, — What a / an. Много вещей или то, что не считаем, — What.",
   "items": [
    {
     "cols": [
      "How …!",
      "What a / an …!",
      "What …!"
     ],
     "why": "How + прилагательное / наречие. What a / an + одна вещь. What + много вещей или то, что не считаем (fun, food, weather).",
     "cards": [
      {
       "t": "… fast the dancers move!",
       "c": 0,
       "why": "*fast* — наречие, существительного после него нет: *How fast the dancers move!*"
      },
      {
       "t": "… exciting festival!",
       "c": 1,
       "why": "*festival* — один, можно посчитать: *What an exciting festival!*"
      },
      {
       "t": "… delicious food!",
       "c": 2,
       "why": "*food* не считаем — без a: *What delicious food!*"
      },
      {
       "t": "… colourful lanterns!",
       "c": 2,
       "why": "*lanterns* — много: *What colourful lanterns!*"
      },
      {
       "t": "… huge cake!",
       "c": 1,
       "why": "*cake* — один торт: *What a huge cake!*"
      },
      {
       "t": "… kind your grandma is!",
       "c": 0,
       "why": "*kind* — прилагательное, дальше *your grandma is*: *How kind your grandma is!*"
      }
     ],
     "retry": {
      "cols": [
       "How …!",
       "What a / an …!",
       "What …!"
      ],
      "why": "How + прилагательное / наречие. What a / an + одна вещь. What + много вещей или то, что не считаем (fun, food, weather).",
      "cards": [
       {
        "t": "… loud the fireworks are!",
        "c": 0,
        "why": "*loud* — прилагательное, дальше *the fireworks are*: *How loud the fireworks are!*"
       },
       {
        "t": "… brilliant idea!",
        "c": 1,
        "why": "*idea* — одна: *What a brilliant idea!*"
       },
       {
        "t": "… great fun!",
        "c": 2,
        "why": "*fun* не считаем — без a: *What great fun!*"
       },
       {
        "t": "… funny masks!",
        "c": 2,
        "why": "*masks* — много: *What funny masks!*"
       },
       {
        "t": "… unusual tradition!",
        "c": 1,
        "why": "*tradition* — одна; *unusual* начинается с гласного звука: *What an unusual tradition!*"
       },
       {
        "t": "… beautifully she dances!",
        "c": 0,
        "why": "*beautifully* — наречие: *How beautifully she dances!*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери начало",
   "hint": "Есть существительное — What (a / an). Нет существительного, только прилагательное или наречие — How.",
   "items": [
    {
     "q": "Grandpa told us about his first carnival. ___ amazing story!",
     "opts": [
      {
       "t": "What an",
       "why": "*story* — одна, её можно посчитать: *What a / an*. *amazing* начинается с гласного звука — *an*.",
       "ok": true
      },
      {
       "t": "What a",
       "why": "Перед гласным звуком (*amazing*) нужно *an*: *What an amazing story!*"
      },
      {
       "t": "How",
       "why": "Дальше есть существительное *story* — нужно *What an*, а не *How*."
      }
     ],
     "retry": {
      "q": "We saw a parade with fifty elephants. ___ unusual parade!",
      "opts": [
       {
        "t": "What an",
        "why": "*parade* — один, можно посчитать: *What a / an*. *unusual* начинается с гласного звука — *an*.",
        "ok": true
       },
       {
        "t": "What a",
        "why": "Перед гласным звуком (*unusual*) нужно *an*: *What an unusual parade!*"
       },
       {
        "t": "How",
        "why": "Дальше есть существительное *parade* — нужно *What an*, а не *How*."
       }
      ]
     }
    },
    {
     "q": "It's raining on the day of the festival. ___ awful weather!",
     "opts": [
      {
       "t": "What",
       "why": "*weather* не считаем — *What* без a / an.",
       "ok": true
      },
      {
       "t": "What an",
       "why": "*weather* не считаем, поэтому *a / an* не ставим: *What awful weather!*"
      },
      {
       "t": "How",
       "why": "Дальше есть существительное *weather* — нужно *What*."
      }
     ],
     "retry": {
      "q": "Listen to the band! ___ good music! Let's dance!",
      "opts": [
       {
        "t": "What",
        "why": "*music* не считаем — *What* без a.",
        "ok": true
       },
       {
        "t": "What a",
        "why": "*music* не считаем, поэтому *a* не ставим: *What good music!*"
       },
       {
        "t": "How",
        "why": "Дальше есть существительное *music* — нужно *What*."
       }
      ]
     }
    },
    {
     "q": "Look at the fireworks! ___ bright they are!",
     "opts": [
      {
       "t": "How",
       "why": "*bright* — прилагательное, существительного после него нет: *How bright they are!*",
       "ok": true
      },
      {
       "t": "What",
       "why": "*What* ставим перед существительным. Здесь *bright* — прилагательное: *How*."
      },
      {
       "t": "What a",
       "why": "*What a* — перед одной вещью (существительным). Здесь *bright* — прилагательное: *How*."
      }
     ],
     "retry": {
      "q": "Listen to Mia! ___ beautifully she sings!",
      "opts": [
       {
        "t": "How",
        "why": "*beautifully* — наречие: *How beautifully she sings!*",
        "ok": true
       },
       {
        "t": "What",
        "why": "*What* ставим перед существительным. Здесь *beautifully* — наречие: *How*."
       },
       {
        "t": "What a",
        "why": "*What a* — перед одной вещью (существительным). Здесь *beautifully* — наречие: *How*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши начало восклицания",
   "say": "Впиши How, What, What a или What an.",
   "hint": "Прилагательное / наречие без существительного — How. Одна вещь — What a (перед гласным звуком — What an). Много вещей или то, что не считаем, — What.",
   "items": [
    {
     "q": "___ lovely decorations! Did you make them yourself?",
     "answers": [
      "What"
     ],
     "why": "*decorations* — много: *What* без a.",
     "wrong": [
      {
       "a": [
        "What a"
       ],
       "why": "*decorations* — много, а *a* ставим только перед одной вещью: *What lovely decorations!*"
      },
      {
       "a": [
        "How"
       ],
       "why": "Дальше есть существительное *decorations* — нужно *What*."
      }
     ],
     "other": "Много вещей — What без a.",
     "retry": {
      "q": "___ delicious pancakes! Can I have another one?",
      "answers": [
       "What"
      ],
      "why": "*pancakes* — много: *What* без a.",
      "wrong": [
       {
        "a": [
         "What a"
        ],
        "why": "*pancakes* — много, а *a* ставим только перед одной вещью: *What delicious pancakes!*"
       },
       {
        "a": [
         "How"
        ],
        "why": "Дальше есть существительное *pancakes* — нужно *What*."
       }
      ],
      "other": "Много вещей — What без a."
     }
    },
    {
     "q": "___ exciting day! I'll never forget it.",
     "answers": [
      "What an"
     ],
     "why": "*day* — один: *What a / an*; *exciting* начинается с гласного звука — *What an*.",
     "wrong": [
      {
       "a": [
        "What a"
       ],
       "why": "Перед гласным звуком (*exciting*) нужно *an*: *What an exciting day!*"
      },
      {
       "a": [
        "How",
        "What"
       ],
       "why": "*day* — один, его можно посчитать: *What an exciting day!*"
      }
     ],
     "other": "Одна вещь — What a / an.",
     "retry": {
      "q": "___ interesting idea! Let's try it.",
      "answers": [
       "What an"
      ],
      "why": "*idea* — одна: *What a / an*; *interesting* начинается с гласного звука — *What an*.",
      "wrong": [
       {
        "a": [
         "What a"
        ],
        "why": "Перед гласным звуком (*interesting*) нужно *an*: *What an interesting idea!*"
       },
       {
        "a": [
         "How",
         "What"
        ],
        "why": "*idea* — одна, её можно посчитать: *What an interesting idea!*"
       }
      ],
      "other": "Одна вещь — What a / an."
     }
    },
    {
     "q": "___ carefully Dad carries the birthday cake!",
     "answers": [
      "How"
     ],
     "why": "*carefully* — наречие: *How*.",
     "wrong": [
      {
       "a": [
        "What",
        "What a"
       ],
       "why": "*What* ставим перед существительным. *carefully* — наречие: *How carefully…!*"
      }
     ],
     "other": "Наречие — How.",
     "retry": {
      "q": "___ quickly the holidays go!",
      "answers": [
       "How"
      ],
      "why": "*quickly* — наречие: *How*.",
      "wrong": [
       {
        "a": [
         "What",
         "What a"
        ],
        "why": "*What* ставим перед существительным. *quickly* — наречие: *How quickly…!*"
       }
      ],
      "other": "Наречие — How."
     }
    },
    {
     "q": "___ great fun! Let's do it again next year!",
     "answers": [
      "What"
     ],
     "why": "*fun* не считаем: *What* без a.",
     "wrong": [
      {
       "a": [
        "What a"
       ],
       "why": "*fun* не считаем, поэтому *a* не ставим: *What great fun!*"
      },
      {
       "a": [
        "How"
       ],
       "why": "Дальше есть существительное *fun* — нужно *What*."
      }
     ],
     "other": "То, что не считаем, — What без a.",
     "retry": {
      "q": "___ terrible news! The concert is cancelled.",
      "answers": [
       "What"
      ],
      "why": "*news* не считаем: *What* без a.",
      "wrong": [
       {
        "a": [
         "What a"
        ],
        "why": "*news* не считаем, поэтому *a* не ставим: *What terrible news!*"
       },
       {
        "a": [
         "How"
        ],
        "why": "Дальше есть существительное *news* — нужно *What*."
       }
      ],
      "other": "То, что не считаем, — What без a."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "What a / an — только перед одной вещью, которую можно посчитать. Много вещей и то, что не считаем, — просто What.",
   "items": [
    {
     "q": "Перед каким словом нужно *What a*, а не просто *What*?",
     "cards": [
      {
       "t": "party",
       "ok": true,
       "why": "*party* — одна, её можно посчитать: *What a party!*"
      },
      {
       "t": "weather",
       "why": "*weather* не считаем: *What weather!* — без a."
      },
      {
       "t": "fun",
       "why": "*fun* не считаем: *What fun!* — без a."
      },
      {
       "t": "costumes",
       "why": "*costumes* — много: *What costumes!* — без a."
      },
      {
       "t": "music",
       "why": "*music* не считаем: *What music!* — без a."
      }
     ],
     "why": "*a / an* — только перед одной вещью, которую можно посчитать.",
     "retry": {
      "q": "Перед каким словом нужно просто *What*, без a / an?",
      "cards": [
       {
        "t": "weather",
        "ok": true,
        "why": "*weather* не считаем: *What lovely weather!* — без a."
       },
       {
        "t": "day",
        "why": "*day* — один: *What a day!*"
       },
       {
        "t": "idea",
        "why": "*idea* — одна: *What an idea!*"
       },
       {
        "t": "holiday",
        "why": "*holiday* — один: *What a holiday!*"
       },
       {
        "t": "surprise",
        "why": "*surprise* — один: *What a surprise!*"
       }
      ],
      "why": "*a / an* — только перед одной вещью, которую можно посчитать. *weather* не считаем."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Сделай восклицание",
   "say": "Перепиши предложение как восклицание, начав со слова из задания.",
   "hint": "What (a / an) + прилагательное + существительное! How + прилагательное + кто + глагол (порядок как в обычном предложении)!",
   "items": [
    {
     "src": "It's a beautiful day.",
     "task": "Начни с What.",
     "answers": [
      "What a beautiful day!",
      "What a beautiful day it is!"
     ],
     "why": "*day* — один: *What a beautiful day!*",
     "wrong": [
      {
       "a": [
        "What beautiful day!",
        "What beautiful day it is!"
       ],
       "why": "*day* — один, его можно посчитать: нужно *a* — *What a beautiful day!*"
      },
      {
       "a": [
        "What a beautiful day is it!"
       ],
       "why": "В восклицании порядок как в обычном предложении: *it is*."
      }
     ],
     "other": "Начни так: What a …",
     "retry": {
      "src": "It's an unusual festival.",
      "task": "Начни с What.",
      "answers": [
       "What an unusual festival!",
       "What an unusual festival it is!"
      ],
      "why": "*festival* — один; *unusual* начинается с гласного звука: *What an unusual festival!*",
      "wrong": [
       {
        "a": [
         "What a unusual festival!",
         "What a unusual festival it is!"
        ],
        "why": "Перед гласным звуком (*unusual*) нужно *an*."
       },
       {
        "a": [
         "What unusual festival!",
         "What unusual festival it is!"
        ],
        "why": "*festival* — один, его можно посчитать: нужно *an* — *What an unusual festival!*"
       }
      ],
      "other": "Начни так: What an …"
     }
    },
    {
     "src": "The costumes are colourful.",
     "task": "Начни с How.",
     "answers": [
      "How colourful the costumes are!"
     ],
     "why": "*How* + прилагательное + *the costumes are* — порядок как в обычном предложении.",
     "wrong": [
      {
       "a": [
        "How colourful are the costumes!"
       ],
       "why": "Так звучит вопрос. В восклицании порядок как в обычном предложении: *the costumes are*."
      },
      {
       "a": [
        "How colourful the costumes!"
       ],
       "why": "Не хватает глагола: *the costumes are*."
      }
     ],
     "other": "Начни так: How colourful … и не меняй порядок the costumes are.",
     "retry": {
      "src": "The parade is long.",
      "task": "Начни с How.",
      "answers": [
       "How long the parade is!"
      ],
      "why": "*How* + прилагательное + *the parade is* — порядок как в обычном предложении.",
      "wrong": [
       {
        "a": [
         "How long is the parade!"
        ],
        "why": "Так звучит вопрос. В восклицании порядок как в обычном предложении: *the parade is*."
       },
       {
        "a": [
         "How long the parade!"
        ],
        "why": "Не хватает глагола: *the parade is*."
       }
      ],
      "other": "Начни так: How long … и не меняй порядок the parade is."
     }
    },
    {
     "src": "The weather is terrible.",
     "task": "Начни с What.",
     "answers": [
      "What terrible weather!",
      "What terrible weather it is!"
     ],
     "why": "*weather* не считаем: *What terrible weather!* — без a.",
     "wrong": [
      {
       "a": [
        "What a terrible weather!",
        "What a terrible weather it is!"
       ],
       "why": "*weather* не считаем, поэтому *a* не ставим."
      }
     ],
     "other": "Начни так: What terrible …",
     "retry": {
      "src": "The fireworks are amazing.",
      "task": "Начни с What.",
      "answers": [
       "What amazing fireworks!",
       "What amazing fireworks they are!"
      ],
      "why": "*fireworks* — много: *What amazing fireworks!* — без a / an.",
      "wrong": [
       {
        "a": [
         "What an amazing fireworks!",
         "What an amazing fireworks they are!"
        ],
        "why": "*fireworks* — много, а *an* ставим только перед одной вещью."
       }
      ],
      "other": "Начни так: What amazing …"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "На фестивале",
   "say": "Выбери подходящее начало в каждой реплике.",
   "hint": "How — перед прилагательным или наречием. What a — перед одной вещью. What — перед многими вещами и тем, что не считаем. «Ну разве не здорово…!» — Isn't it…!",
   "items": [
    {
     "names": [
      "Sophie",
      "Dan"
     ],
     "scene": "Софи и Дэн пришли на летний фестиваль в парке.",
     "lines": [
      {
       "who": 0,
       "t": "Wow, look at all these people! ___ crowd!",
       "opts": [
        {
         "t": "What a",
         "why": "*crowd* — одна толпа, можно посчитать: *What a crowd!*",
         "ok": true
        },
        {
         "t": "What",
         "why": "*crowd* — одна, её можно посчитать: нужно *a* — *What a crowd!*"
        },
        {
         "t": "How",
         "why": "Дальше существительное *crowd* — нужно *What a*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And listen to the band. ___ great music!",
       "opts": [
        {
         "t": "What",
         "why": "*music* не считаем: *What* без a.",
         "ok": true
        },
        {
         "t": "What a",
         "why": "*music* не считаем, поэтому *a* не ставим: *What great music!*"
        },
        {
         "t": "How",
         "why": "Дальше существительное *music* — нужно *What*."
        }
       ]
      },
      {
       "who": 0,
       "t": "___ to be here! I'm so glad we came.",
       "opts": [
        {
         "t": "Isn't it great",
         "why": "Восклицание в форме отрицательного вопроса: «Как же здорово…!» Ответа не ждут.",
         "ok": true
        },
        {
         "t": "Is it great",
         "why": "Это обычный вопрос «Здорово ли?». А Софи восхищается: *Isn't it great…!*"
        },
        {
         "t": "It isn't great",
         "why": "Это значит «здесь не здорово» — наоборот. Восхищение: *Isn't it great…!*"
        }
       ]
      },
      {
       "who": 1,
       "t": "Look at those dancers. ___ fast they move!",
       "opts": [
        {
         "t": "How",
         "why": "*fast* — наречие: *How fast they move!*",
         "ok": true
        },
        {
         "t": "What",
         "why": "*What* ставим перед существительным. *fast* — наречие: *How*."
        },
        {
         "t": "What a",
         "why": "*What a* — перед одной вещью. *fast* — наречие: *How*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Come on, let's dance too!"
      }
     ],
     "why": "How + прилагательное / наречие; What a + одна вещь; What + много вещей или то, что не считаем; Isn't it…! — восхищение в форме вопроса.",
     "retry": {
      "names": [
       "Olivia",
       "Ryan"
      ],
      "scene": "Оливия и Райан на свадьбе старшей сестры Оливии.",
      "lines": [
       {
        "who": 0,
        "t": "Look at my sister! ___ beautiful dress!",
        "opts": [
         {
          "t": "What a",
          "why": "*dress* — одно, можно посчитать: *What a beautiful dress!*",
          "ok": true
         },
         {
          "t": "What",
          "why": "*dress* — одно, его можно посчитать: нужно *a* — *What a beautiful dress!*"
         },
         {
          "t": "How",
          "why": "Дальше существительное *dress* — нужно *What a*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And the flowers! ___ lovely roses!",
        "opts": [
         {
          "t": "What",
          "why": "*roses* — много: *What* без a.",
          "ok": true
         },
         {
          "t": "What a",
          "why": "*roses* — много, а *a* — только перед одной вещью: *What lovely roses!*"
         },
         {
          "t": "How",
          "why": "Дальше существительное *roses* — нужно *What*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Try this cake. ___ delicious it is!",
        "opts": [
         {
          "t": "How",
          "why": "*delicious* — прилагательное, дальше *it is*: *How delicious it is!*",
          "ok": true
         },
         {
          "t": "What",
          "why": "*What* ставим перед существительным. *delicious* — прилагательное: *How*."
         },
         {
          "t": "What a",
          "why": "*What a* — перед одной вещью. *delicious* — прилагательное: *How*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Mmm! ___ wonderful to see the whole family together!",
        "opts": [
         {
          "t": "Isn't it",
          "why": "Восклицание в форме отрицательного вопроса: «Как же чудесно…!» Ответа не ждут.",
          "ok": true
         },
         {
          "t": "Is it",
          "why": "Это обычный вопрос «Чудесно ли?». А Райан восхищается: *Isn't it wonderful…!*"
         },
         {
          "t": "It isn't",
          "why": "Это значит «не чудесно» — наоборот. Восхищение: *Isn't it wonderful…!*"
         }
        ]
       },
       {
        "who": 0,
        "t": "It really is!"
       }
      ],
      "why": "How + прилагательное / наречие; What a + одна вещь; What + много вещей или то, что не считаем; Isn't it…! — восхищение в форме вопроса."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом восклицании одна ошибка. Найди её и исправь.",
   "hint": "Проверь первое слово: How или What? Есть существительное — What. И проверь a / an перед гласным звуком.",
   "items": [
    {
     "s": "How a lovely surprise!",
     "bad": 0,
     "fix": [
      "What"
     ],
     "why": "Есть существительное *surprise* — нужно *What a*.",
     "pick": {
      "1": "*a* на месте: surprise — одна, её можно посчитать. Ошибка в первом слове."
     },
     "wrong": [
      {
       "a": [
        "Which"
       ],
       "why": "В восклицаниях со словом-существительным — *What a…!*"
      }
     ],
     "retry": {
      "s": "How an exciting match!",
      "bad": 0,
      "fix": [
       "What"
      ],
      "why": "Есть существительное *match* — нужно *What an*.",
      "pick": {
       "1": "*an* на месте: перед гласным звуком *exciting*. Ошибка в первом слове."
      },
      "wrong": [
       {
        "a": [
         "Which"
        ],
        "why": "В восклицаниях со словом-существительным — *What a / an…!*"
       }
      ]
     }
    },
    {
     "s": "What brave the firefighters are!",
     "bad": 0,
     "fix": [
      "How"
     ],
     "why": "*brave* — прилагательное, существительного после него нет: *How brave…!*",
     "pick": {
      "4": "*are* на месте: the firefighters are — порядок как в обычном предложении. Ошибка в первом слове."
     },
     "wrong": [
      {
       "a": [
        "What a"
       ],
       "why": "*What a* — перед одной вещью. *brave* — прилагательное: *How*."
      }
     ],
     "retry": {
      "s": "What fast the horses run!",
      "bad": 0,
      "fix": [
       "How"
      ],
      "why": "*fast* — наречие: *How fast…!*",
      "pick": {
       "4": "*run* на месте: the horses run — порядок как в обычном предложении. Ошибка в первом слове."
      },
      "wrong": [
       {
        "a": [
         "What a"
        ],
        "why": "*What a* — перед одной вещью. *fast* — наречие: *How*."
       }
      ]
     }
    },
    {
     "s": "What a amazing costume!",
     "bad": 1,
     "fix": [
      "an"
     ],
     "why": "*amazing* начинается с гласного звука — *an*: *What an amazing costume!*",
     "pick": {
      "0": "*What* на месте: есть существительное *costume*. Ошибка в артикле."
     },
     "wrong": [
      {
       "a": [
        "the"
       ],
       "why": "В восклицании с одной вещью — *What a / an*, не *the*."
      }
     ],
     "retry": {
      "s": "What a interesting tradition!",
      "bad": 1,
      "fix": [
       "an"
      ],
      "why": "*interesting* начинается с гласного звука — *an*: *What an interesting tradition!*",
      "pick": {
       "0": "*What* на месте: есть существительное *tradition*. Ошибка в артикле."
      },
      "wrong": [
       {
        "a": [
         "the"
        ],
        "why": "В восклицании с одной вещью — *What a / an*, не *the*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Собери восклицания",
   "say": "Соедини начало и конец.",
   "hint": "What a — одна вещь (перед согласным звуком), What an — одна вещь (перед гласным звуком), What — много вещей, How — прилагательное или наречие.",
   "items": [
    {
     "pairs": [
      {
       "l": "What a",
       "r": "lovely present!",
       "why": "*present* — один, *lovely* — с согласного звука: *What a lovely present!*"
      },
      {
       "l": "What an",
       "r": "awesome costume!",
       "why": "*costume* — один, *awesome* — с гласного звука: *What an awesome costume!*"
      },
      {
       "l": "What",
       "r": "beautiful lanterns!",
       "why": "*lanterns* — много: *What beautiful lanterns!*"
      },
      {
       "l": "How",
       "r": "quickly the holidays go!",
       "why": "*quickly* — наречие: *How quickly the holidays go!*"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "What a",
        "r": "wonderful surprise!",
        "why": "*surprise* — один, *wonderful* — с согласного звука: *What a wonderful surprise!*"
       },
       {
        "l": "What an",
        "r": "incredible view!",
        "why": "*view* — один, *incredible* — с гласного звука: *What an incredible view!*"
       },
       {
        "l": "What",
        "r": "fantastic fireworks!",
        "why": "*fireworks* — много: *What fantastic fireworks!*"
       },
       {
        "l": "How",
        "r": "loudly the drums play!",
        "why": "*loudly* — наречие: *How loudly the drums play!*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "How + прилагательное / наречие. What a / an + одна вещь. What + много вещей или то, что не считаем. После How порядок как в обычном предложении.",
   "items": [
    {
     "q": "Правильно ли составлено восклицание?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "How + прилагательное / наречие; What a / an + одна вещь; What + много вещей или то, что не считаем.",
     "rows": [
      {
       "s": "What a nice weather!",
       "ok": false,
       "why": "*weather* не считаем — без a: *What nice weather!*",
       "brief": "weather — без a."
      },
      {
       "s": "How tall she is!",
       "ok": true,
       "why": "Да: How + прилагательное, дальше *she is*.",
       "brief": "How + прилагательное — верно."
      },
      {
       "s": "What an amazing story!",
       "ok": true,
       "why": "Да: одна история, *amazing* с гласного звука — *an*.",
       "brief": "What an + одна вещь — верно."
      },
      {
       "s": "How beautiful costumes!",
       "ok": false,
       "why": "Есть существительное *costumes* — нужно *What*: *What beautiful costumes!*",
       "brief": "Есть существительное — What."
      },
      {
       "s": "Isn't it great to be here!",
       "ok": true,
       "why": "Да, это восклицание в форме отрицательного вопроса.",
       "brief": "Восхищение: Isn't it great…!"
      }
     ],
     "retry": {
      "q": "Правильно ли составлено восклицание?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "How + прилагательное / наречие; What a / an + одна вещь; What + много вещей или то, что не считаем.",
      "rows": [
       {
        "s": "What great fun!",
        "ok": true,
        "why": "Да: *fun* не считаем — What без a.",
        "brief": "fun — без a, верно."
       },
       {
        "s": "What a delicious cakes!",
        "ok": false,
        "why": "*cakes* — много, *a* не нужно: *What delicious cakes!*",
        "brief": "Много вещей — без a."
       },
       {
        "s": "How carefully he drives!",
        "ok": true,
        "why": "Да: How + наречие, дальше *he drives*.",
        "brief": "How + наречие — верно."
       },
       {
        "s": "What a funny clown!",
        "ok": true,
        "why": "Да: один клоун, *funny* с согласного звука — *a*.",
        "brief": "What a + одна вещь — верно."
       },
       {
        "s": "How a lovely day!",
        "ok": false,
        "why": "Есть существительное *day* — нужно *What a lovely day!*",
        "brief": "Есть существительное — What a."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери восклицание",
   "say": "Одно слово лишнее.",
   "hint": "Есть существительное — начинай с What (a / an). Нет существительного — с How, а дальше порядок как в обычном предложении.",
   "items": [
    {
     "ru": "Какой чудесный праздник!",
     "words": [
      "what",
      "a",
      "wonderful",
      "celebration"
     ],
     "answer": "What a wonderful celebration!",
     "why": "*celebration* — один праздник: *What a* + прилагательное + существительное.",
     "extra": [
      "how"
     ],
     "extraWhy": {
      "how": "Есть существительное *celebration* — начинаем с *What a*, *How* не нужно."
     },
     "retry": {
      "ru": "Какая интересная традиция!",
      "words": [
       "what",
       "an",
       "interesting",
       "tradition"
      ],
      "answer": "What an interesting tradition!",
      "why": "*tradition* — одна; *interesting* с гласного звука: *What an*.",
      "extra": [
       "a"
      ],
      "extraWhy": {
       "a": "*interesting* начинается с гласного звука — нужно *an*, а не *a*."
      }
     }
    },
    {
     "ru": "Как красиво они танцуют!",
     "words": [
      "how",
      "beautifully",
      "they",
      "dance"
     ],
     "answer": "How beautifully they dance!",
     "why": "*How* + наречие + *they dance* — порядок как в обычном предложении.",
     "extra": [
      "what"
     ],
     "extraWhy": {
      "what": "*beautifully* — наречие, существительного нет: нужно *How*, а не *What*."
     },
     "wrong": [
      {
       "a": "How they dance beautifully!",
       "why": "Наречие идёт сразу после *How*: *How beautifully they dance!*"
      }
     ],
     "retry": {
      "ru": "Как быстро растут дети!",
      "words": [
       "how",
       "quickly",
       "children",
       "grow"
      ],
      "answer": "How quickly children grow!",
      "why": "*How* + наречие + *children grow* — порядок как в обычном предложении.",
      "extra": [
       "what"
      ],
      "extraWhy": {
       "what": "*quickly* — наречие, существительного после него нет: нужно *How*."
      },
      "wrong": [
       {
        "a": "How children grow quickly!",
        "why": "Наречие идёт сразу после *How*: *How quickly children grow!*"
       }
      ]
     }
    }
   ]
  }
 ]
};
