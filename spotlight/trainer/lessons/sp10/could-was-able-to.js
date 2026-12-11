/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-could-was-able-to",
 "grade": 10,
 "group": "10+",
 "module": "Module 4 · Earth Alert!",
 "topic": "can/could (ability past)",
 "title": "could, couldn't, was able to — умел или смог",
 "memo": {
  "rule": "Как сказать о том, что человек *умел* или *смог* что-то сделать в прошлом. Важно, о чём речь: об умении вообще или об одном случае.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{g:could}\nумел вообще,\nмного раз",
     "I {g:could} swim when I was five.\nЯ умел плавать в пять лет."
    ],
    [
     "{b:was / were\nable to}\nсмог один раз",
     "The firefighters {b:were able to} save the forest.\nПожарные смогли спасти лес."
    ],
    [
     "{r:couldn't}\nне умел\nили не смог",
     "I {r:couldn't} read at four.\nЯ не умел читать в четыре года.\nWe {r:couldn't} find the path.\nМы не смогли найти тропу."
    ]
   ]
  },
  "tables": [
   {
    "title": "was или were?",
    "head": [
     "Кто",
     "Пример"
    ],
    "rows": [
     [
      "I, he, she, it",
      "The vet {b:was able to} help.\nВетеринар смог помочь."
     ],
     [
      "you, we, they",
      "They {b:were able to} escape.\nИм удалось спастись."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Yesterday the rescuers could find the lost hikers.",
    "good": "Yesterday the rescuers were able to find the lost hikers.",
    "why": "Смогли один раз — were able to."
   },
   {
    "bad": "She could swam very fast.",
    "good": "She could swim very fast.",
    "why": "После could — начальная форма глагола."
   },
   {
    "bad": "We was able to help.",
    "good": "We were able to help.",
    "why": "we, you, they — were."
   }
  ],
  "remember": "Один успех в прошлом — {b:was / were able to}, а не could. «Не смог» и «не умел» — всегда можно {r:couldn't}.",
  "note": "«Не смог» в конкретной ситуации можно сказать и так: We weren't able to find the path.",
  "examples": [
   {
    "en": "My grandma could run very fast when she was young.",
    "ru": "В молодости моя бабушка умела очень быстро бегать."
   },
   {
    "en": "The river flooded the town, but everyone was able to escape.",
    "ru": "Река затопила город, но всем удалось спастись."
   },
   {
    "en": "The volunteers were able to clean the whole beach.",
    "ru": "Волонтёрам удалось очистить весь пляж."
   },
   {
    "en": "It was too foggy, so we couldn't see the mountains.",
    "ru": "Был слишком густой туман, поэтому мы не видели гор."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Умел вообще, много раз — *could*. Смог один раз, в конкретной ситуации — *was / were able to*. Не умел или не смог — *couldn't*. После них — глагол в начальной форме.",
   "items": [
    {
     "q": "When my grandad was young, he ___ climb trees like a monkey.",
     "opts": [
      {
       "t": "could",
       "ok": true,
       "why": "Умел вообще, много раз — *could*."
      },
      {
       "t": "can",
       "why": "*can* — о настоящем. А это было в прошлом: *could*."
      },
      {
       "t": "could to",
       "why": "После could to не ставят: *could climb*."
      }
     ],
     "retry": {
      "q": "When Anna was six, she ___ speak two languages.",
      "opts": [
       {
        "t": "could",
        "ok": true,
        "why": "Умела вообще — *could*."
       },
       {
        "t": "can",
        "why": "*can* — о настоящем. А это было в прошлом: *could*."
       },
       {
        "t": "could to",
        "why": "После could to не ставят: *could speak*."
       }
      ]
     }
    },
    {
     "q": "The fire was huge, but the firefighters ___ save the village.",
     "opts": [
      {
       "t": "were able to",
       "ok": true,
       "why": "Смогли один раз, в этой ситуации — *were able to* (firefighters — они → were)."
      },
      {
       "t": "could",
       "why": "Это один конкретный случай: смогли сделать один раз. Тут нужно *were able to*, а не could."
      },
      {
       "t": "was able to",
       "why": "firefighters — их много (they), поэтому *were able to*."
      }
     ],
     "retry": {
      "q": "The boat sank, but the sailors ___ swim to the shore.",
      "opts": [
       {
        "t": "were able to",
        "ok": true,
        "why": "Смогли один раз, в этой ситуации — *were able to* (sailors — они → were)."
       },
       {
        "t": "could",
        "why": "Это один конкретный случай: смогли сделать один раз. Тут нужно *were able to*, а не could."
       },
       {
        "t": "was able to",
        "why": "sailors — их много (they), поэтому *were able to*."
       }
      ]
     }
    },
    {
     "q": "We looked everywhere, but we ___ find the injured bird.",
     "opts": [
      {
       "t": "couldn't",
       "ok": true,
       "why": "Не смогли — *couldn't*."
      },
      {
       "t": "can't",
       "why": "*can* — о настоящем. А это было в прошлом: *couldn't*."
      },
      {
       "t": "could",
       "why": "could — «могли». А птицу так и не нашли: *couldn't*."
      }
     ],
     "retry": {
      "q": "It was very foggy, so the pilot ___ land the plane.",
      "opts": [
       {
        "t": "couldn't",
        "ok": true,
        "why": "Не смог — *couldn't*."
       },
       {
        "t": "can't",
        "why": "*can* — о настоящем. А это было в прошлом: *couldn't*."
       },
       {
        "t": "could",
        "why": "could — «мог». А из-за тумана посадить самолёт не получилось: *couldn't*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Умел или смог?",
   "say": "Как сказать это по-английски? Разложи фразы по столбикам.",
   "hint": "Умел вообще, много раз — *could*. Смог один раз, в конкретной ситуации — *was / were able to*. Не умел или не смог — *couldn't*. После них — глагол в начальной форме.",
   "items": [
    {
     "cols": [
      "could — умел вообще",
      "was / were able to — смог один раз",
      "couldn't — не умел или не смог"
     ],
     "cards": [
      {
       "t": "В детстве я умел жонглировать.",
       "c": 0,
       "why": "Умение вообще: I *could* juggle when I was a child."
      },
      {
       "t": "Вчера мы смогли спасти щенка из реки.",
       "c": 1,
       "why": "Один случай: We *were able to* save a puppy from the river yesterday."
      },
      {
       "t": "Я не смог открыть окно.",
       "c": 2,
       "why": "Не смог: I *couldn't* open the window."
      },
      {
       "t": "В молодости бабушка умела быстро бегать.",
       "c": 0,
       "why": "Умение вообще: Grandma *could* run fast when she was young."
      },
      {
       "t": "Спасатели смогли найти туристов в горах.",
       "c": 1,
       "why": "Один случай: The rescuers *were able to* find the tourists in the mountains."
      },
      {
       "t": "В пять лет я не умел читать.",
       "c": 2,
       "why": "Не умел: I *couldn't* read when I was five."
      }
     ],
     "why": "Умел вообще — *could*. Смог в конкретной ситуации — *was / were able to*. Не умел или не смог — *couldn't*.",
     "retry": {
      "cols": [
       "could — умел вообще",
       "was / were able to — смог один раз",
       "couldn't — не умел или не смог"
      ],
      "cards": [
       {
        "t": "В школе папа умел играть на гитаре.",
        "c": 0,
        "why": "Умение вообще: Dad *could* play the guitar at school."
       },
       {
        "t": "Ветеринар смог спасти раненую лису.",
        "c": 1,
        "why": "Один случай: The vet *was able to* save the injured fox."
       },
       {
        "t": "Мы не смогли найти тропинку.",
        "c": 2,
        "why": "Не смогли: We *couldn't* find the path."
       },
       {
        "t": "В детстве моя сестра умела рисовать животных.",
        "c": 0,
        "why": "Умение вообще: My sister *could* draw animals as a child."
       },
       {
        "t": "Волонтёры смогли посадить сто деревьев за день.",
        "c": 1,
        "why": "Один случай: The volunteers *were able to* plant 100 trees in a day."
       },
       {
        "t": "Раньше я не умел кататься на коньках.",
        "c": 2,
        "why": "Не умел: I *couldn't* skate before."
       }
      ],
      "why": "Умел вообще — *could*. Смог в конкретной ситуации — *was / were able to*. Не умел или не смог — *couldn't*."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши could, couldn't или was / were able to",
   "say": "Впиши could, couldn't, was able to или were able to.",
   "hint": "Умел вообще, много раз — *could*. Смог один раз, в конкретной ситуации — *was / were able to*. Не умел или не смог — *couldn't*. После них — глагол в начальной форме.",
   "items": [
    {
     "q": "The storm destroyed the bridge, but the villagers ___ cross the river by boat.",
     "answers": [
      "were able to"
     ],
     "why": "Смогли один раз, в этой ситуации — *were able to* (villagers — они).",
     "wrong": [
      {
       "a": [
        "could"
       ],
       "why": "Это один конкретный случай: смогли сделать один раз. Тут нужно *were able to*, а не could."
      },
      {
       "a": [
        "was able to"
       ],
       "why": "villagers — их много (they): *were able to*."
      },
      {
       "a": [
        "couldn't",
        "could not"
       ],
       "why": "couldn't — «не смогли». А они переправились на лодке: *were able to*."
      }
     ],
     "other": "Умел вообще — could. Смог один раз — was / were able to. Не смог, не умел — couldn't.",
     "retry": {
      "q": "The road was closed, but the doctors ___ reach the village by helicopter.",
      "answers": [
       "were able to"
      ],
      "why": "Смогли один раз, в этой ситуации — *were able to* (doctors — они).",
      "wrong": [
       {
        "a": [
         "could"
        ],
        "why": "Это один конкретный случай: смогли сделать один раз. Тут нужно *were able to*, а не could."
       },
       {
        "a": [
         "was able to"
        ],
        "why": "doctors — их много (they): *were able to*."
       },
       {
        "a": [
         "couldn't",
         "could not"
        ],
        "why": "couldn't — «не смогли». А они добрались на вертолёте: *were able to*."
       }
      ],
      "other": "Умел вообще — could. Смог один раз — was / were able to. Не смог, не умел — couldn't."
     }
    },
    {
     "q": "My little brother was very clever. He ___ read when he was four.",
     "answers": [
      "could",
      "was able to"
     ],
     "why": "Умел вообще — *could* (was able to тоже возможно, но обычно говорят could).",
     "wrong": [
      {
       "a": [
        "can"
       ],
       "why": "*can* — о настоящем. А это было в прошлом: *could*."
      },
      {
       "a": [
        "couldn't",
        "could not"
       ],
       "why": "couldn't — «не умел». А он был очень способный: *could*."
      }
     ],
     "other": "Умел вообще — could. Смог один раз — was / were able to. Не смог, не умел — couldn't.",
     "retry": {
      "q": "My mum was a great swimmer. She ___ swim across the lake when she was ten.",
      "answers": [
       "could",
       "was able to"
      ],
      "why": "Умела вообще — *could* (was able to тоже возможно, но обычно говорят could).",
      "wrong": [
       {
        "a": [
         "can"
        ],
        "why": "*can* — о настоящем. А это было в прошлом: *could*."
       },
       {
        "a": [
         "couldn't",
         "could not"
        ],
        "why": "couldn't — «не умела». А она отлично плавала: *could*."
       }
      ],
      "other": "Умел вообще — could. Смог один раз — was / were able to. Не смог, не умел — couldn't."
     }
    },
    {
     "q": "The water was too cold, so we ___ swim in the lake.",
     "answers": [
      "couldn't",
      "could not",
      "weren't able to",
      "were not able to"
     ],
     "why": "Не смогли — *couldn't* (или weren't able to).",
     "wrong": [
      {
       "a": [
        "could"
       ],
       "why": "could — «могли». А вода была слишком холодной: *couldn't*."
      },
      {
       "a": [
        "can't",
        "cannot"
       ],
       "why": "*can* — о настоящем. А это было в прошлом: *couldn't*."
      }
     ],
     "other": "Умел вообще — could. Смог один раз — was / were able to. Не смог, не умел — couldn't.",
     "retry": {
      "q": "The snow was too deep, so the bus ___ get to our village.",
      "answers": [
       "couldn't",
       "could not",
       "wasn't able to",
       "was not able to"
      ],
      "why": "Не смог — *couldn't* (или wasn't able to).",
      "wrong": [
       {
        "a": [
         "could"
        ],
        "why": "could — «мог». А снег был слишком глубоким: *couldn't*."
       },
       {
        "a": [
         "can't",
         "cannot"
        ],
        "why": "*can* — о настоящем. А это было в прошлом: *couldn't*."
       }
      ],
      "other": "Умел вообще — could. Смог один раз — was / were able to. Не смог, не умел — couldn't."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Уборка пляжа",
   "hint": "Умел вообще, много раз — *could*. Смог один раз, в конкретной ситуации — *was / were able to*. Не умел или не смог — *couldn't*. После них — глагол в начальной форме.",
   "items": [
    {
     "names": [
      "Emma",
      "Jack"
     ],
     "scene": "Эмма спрашивает Джека, как прошла субботняя уборка пляжа.",
     "lines": [
      {
       "who": 0,
       "t": "How was the beach clean-up on Saturday?"
      },
      {
       "who": 1,
       "t": "Great! There was so much plastic, but we ___ collect fifty bags of rubbish.",
       "opts": [
        {
         "t": "were able to",
         "ok": true,
         "why": "Смогли один раз — *were able to*."
        },
        {
         "t": "could",
         "why": "Это один конкретный случай: смогли сделать один раз. Тут нужно *were able to*, а не could."
        }
       ]
      },
      {
       "who": 0,
       "t": "Wow! Did you find any animals?"
      },
      {
       "who": 1,
       "t": "Yes, a seagull with plastic round its leg. At first we ___ catch it.",
       "opts": [
        {
         "t": "couldn't",
         "ok": true,
         "why": "Не смогли — *couldn't*."
        },
        {
         "t": "can't",
         "why": "*can* — о настоящем. А это было в прошлом: *couldn't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Poor bird! What happened then?"
      },
      {
       "who": 1,
       "t": "Luckily, a vet came, and she ___ free its leg.",
       "opts": [
        {
         "t": "was able to",
         "ok": true,
         "why": "Смогла один раз — *was able to* (she → was)."
        },
        {
         "t": "were able to",
         "why": "she — одна, поэтому *was able to*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Brilliant! When I was little, I ___ name every bird on our beach.",
       "opts": [
        {
         "t": "could",
         "ok": true,
         "why": "Умела вообще — *could*."
        },
        {
         "t": "can",
         "why": "*can* — о настоящем. А это было в прошлом: *could*."
        }
       ]
      }
     ],
     "why": "Смогли один раз — *was / were able to*; не смогли — *couldn't*; умела вообще — *could*.",
     "retry": {
      "names": [
       "Max",
       "Sophie"
      ],
      "scene": "Макс рассказывает Софи о походе с классом.",
      "lines": [
       {
        "who": 0,
        "t": "We went to the hills with our class last weekend!"
       },
       {
        "who": 1,
        "t": "Did you get to the top?"
       },
       {
        "who": 0,
        "t": "Yes! It was hard, but we ___ reach the top before lunch.",
        "opts": [
         {
          "t": "were able to",
          "ok": true,
          "why": "Смогли один раз — *were able to*."
         },
         {
          "t": "could",
          "why": "Это один конкретный случай: смогли сделать один раз. Тут нужно *were able to*, а не could."
         }
        ]
       },
       {
        "who": 1,
        "t": "Did you see the old castle?"
       },
       {
        "who": 0,
        "t": "No, it was too foggy, so we ___ see it.",
        "opts": [
         {
          "t": "couldn't",
          "ok": true,
          "why": "Не смогли — *couldn't*."
         },
         {
          "t": "can't",
          "why": "*can* — о настоящем. А это было в прошлом: *couldn't*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And did anyone get lost?"
       },
       {
        "who": 0,
        "t": "Tom did! But our teacher ___ find him in ten minutes.",
        "opts": [
         {
          "t": "was able to",
          "ok": true,
          "why": "Смог(ла) один раз — *was able to* (teacher — один человек → was)."
         },
         {
          "t": "were able to",
          "why": "teacher — один человек, поэтому *was able to*."
         }
        ]
       },
       {
        "who": 1,
        "t": "That's funny! Tom is great with maps. When he was eight, he ___ read any map.",
        "opts": [
         {
          "t": "could",
          "ok": true,
          "why": "Умел вообще — *could*."
         },
         {
          "t": "can",
          "why": "*can* — о настоящем. А это было в прошлом: *could*."
         }
        ]
       }
      ],
      "why": "Смогли один раз — *was / were able to*; не смогли — *couldn't*; умел вообще — *could*."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши предложение так, как сказано в задании.",
   "hint": "Умел вообще, много раз — *could*. Смог один раз, в конкретной ситуации — *was / were able to*. Не умел или не смог — *couldn't*. После них — глагол в начальной форме.",
   "items": [
    {
     "src": "The climbers managed to reach the top of the plateau.",
     "task": "Используй were able to. Начни так: The climbers …",
     "answers": [
      "The climbers were able to reach the top of the plateau."
     ],
     "why": "managed to = смогли один раз: *were able to reach*.",
     "wrong": [
      {
       "a": [
        "The climbers could reach the top of the plateau."
       ],
       "why": "Это один конкретный случай: смогли сделать один раз. Тут нужно *were able to*, а не could."
      },
      {
       "a": [
        "The climbers was able to reach the top of the plateau."
       ],
       "why": "climbers — они: *were able to*."
      }
     ],
     "other": "Смогли один раз — The climbers *were able to reach* the top of the plateau.",
     "retry": {
      "src": "The volunteers managed to plant 200 trees.",
      "task": "Используй were able to. Начни так: The volunteers …",
      "answers": [
       "The volunteers were able to plant 200 trees."
      ],
      "why": "managed to = смогли один раз: *were able to plant*.",
      "wrong": [
       {
        "a": [
         "The volunteers could plant 200 trees."
        ],
        "why": "Это один конкретный случай: смогли сделать один раз. Тут нужно *were able to*, а не could."
       },
       {
        "a": [
         "The volunteers was able to plant 200 trees."
        ],
        "why": "volunteers — они: *were able to*."
       }
      ],
      "other": "Смогли один раз — The volunteers *were able to plant* 200 trees."
     }
    },
    {
     "src": "Tom didn't manage to finish the race.",
     "task": "Используй couldn't. Начни так: Tom …",
     "answers": [
      "Tom couldn't finish the race.",
      "Tom could not finish the race."
     ],
     "why": "Не смог — *couldn't finish*.",
     "wrong": [
      {
       "a": [
        "Tom can't finish the race."
       ],
       "why": "*can* — о настоящем. А это было в прошлом: *couldn't*."
      },
      {
       "a": [
        "Tom couldn't finished the race."
       ],
       "why": "После couldn't — начальная форма: *finish*."
      }
     ],
     "other": "Не смог — Tom *couldn't finish* the race.",
     "retry": {
      "src": "Mia didn't manage to answer the last question.",
      "task": "Используй couldn't. Начни так: Mia …",
      "answers": [
       "Mia couldn't answer the last question.",
       "Mia could not answer the last question."
      ],
      "why": "Не смогла — *couldn't answer*.",
      "wrong": [
       {
        "a": [
         "Mia can't answer the last question."
        ],
        "why": "*can* — о настоящем. А это было в прошлом: *couldn't*."
       },
       {
        "a": [
         "Mia couldn't answered the last question."
        ],
        "why": "После couldn't — начальная форма: *answer*."
       }
      ],
      "other": "Не смогла — Mia *couldn't answer* the last question."
     }
    },
    {
     "src": "I knew how to ride a horse when I was ten.",
     "task": "Используй could. Начни так: I …",
     "answers": [
      "I could ride a horse when I was ten."
     ],
     "why": "Умел вообще — *could ride*.",
     "wrong": [
      {
       "a": [
        "I can ride a horse when I was ten."
       ],
       "why": "*can* — о настоящем. А это было в прошлом: *could*."
      },
      {
       "a": [
        "I could rode a horse when I was ten."
       ],
       "why": "После could — начальная форма: *ride*."
      }
     ],
     "other": "Умел вообще — I *could ride* a horse when I was ten.",
     "retry": {
      "src": "My dad knew how to play the guitar when he was at school.",
      "task": "Используй could. Начни так: My dad …",
      "answers": [
       "My dad could play the guitar when he was at school."
      ],
      "why": "Умел вообще — *could play*.",
      "wrong": [
       {
        "a": [
         "My dad can play the guitar when he was at school."
        ],
        "why": "*can* — о настоящем. А это было в прошлом: *could*."
       },
       {
        "a": [
         "My dad could played the guitar when he was at school."
        ],
        "why": "После could — начальная форма: *play*."
       }
      ],
      "other": "Умел вообще — My dad *could play* the guitar when he was at school."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное (можно несколько слов).",
   "hint": "Умел вообще, много раз — *could*. Смог один раз, в конкретной ситуации — *was / were able to*. Не умел или не смог — *couldn't*. После них — глагол в начальной форме.",
   "items": [
    {
     "s": "Yesterday the rescuers could find the lost hikers.",
     "bad": 3,
     "fix": [
      "were able to",
      "managed to"
     ],
     "why": "Смогли один раз, вчера — *were able to*.",
     "wrong": [
      {
       "a": [
        "was able to"
       ],
       "why": "rescuers — они: *were able to*."
      },
      {
       "a": [
        "can"
       ],
       "why": "*can* — о настоящем. А это было в прошлом: *were able to*."
      }
     ],
     "pick": {
      "0": "Yesterday — верно: это было вчера. Ошибка в модальном глаголе.",
      "4": "find — верно: после модального глагола начальная форма."
     },
     "retry": {
      "s": "Last night the vet could save the injured fox.",
      "bad": 4,
      "fix": [
       "was able to",
       "managed to"
      ],
      "why": "Смог один раз, вчера вечером — *was able to*.",
      "wrong": [
       {
        "a": [
         "were able to"
        ],
        "why": "vet — один человек: *was able to*."
       },
       {
        "a": [
         "can"
        ],
        "why": "*can* — о настоящем. А это было в прошлом: *was able to*."
       }
      ],
      "pick": {
       "0": "Last night — верно: это было вчера вечером. Ошибка в модальном глаголе.",
       "5": "save — верно: после модального глагола начальная форма."
      }
     }
    },
    {
     "s": "When she was little, she could swam very fast.",
     "bad": 6,
     "fix": [
      "swim"
     ],
     "why": "После could — начальная форма: *could swim*.",
     "wrong": [
      {
       "a": [
        "to swim"
       ],
       "why": "После could to не ставят: *swim*."
      }
     ],
     "pick": {
      "5": "could здесь верно: умела вообще. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "My grandad could spoke three languages.",
      "bad": 3,
      "fix": [
       "speak"
      ],
      "why": "После could — начальная форма: *could speak*.",
      "wrong": [
       {
        "a": [
         "to speak"
        ],
        "why": "После could to не ставят: *speak*."
       }
      ],
      "pick": {
       "2": "could здесь верно: умел вообще. Ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "The fire was so big that the firefighters can't stop it.",
     "bad": 8,
     "fix": [
      "couldn't",
      "could not",
      "weren't able to",
      "were not able to"
     ],
     "why": "Это было в прошлом: не смогли — *couldn't*.",
     "wrong": [
      {
       "a": [
        "could"
       ],
       "why": "could — «могли». А пожар был слишком большим: *couldn't*."
      }
     ],
     "pick": {
      "2": "was — верно, это прошлое. Поэтому и модальный нужен в прошлом."
     },
     "retry": {
      "s": "It was very dark, so we can't find the path.",
      "bad": 6,
      "fix": [
       "couldn't",
       "could not",
       "weren't able to",
       "were not able to"
      ],
      "why": "Это было в прошлом: не смогли — *couldn't*.",
      "wrong": [
       {
        "a": [
         "could"
        ],
        "why": "could — «могли». А было слишком темно: *couldn't*."
       }
      ],
      "pick": {
       "1": "was — верно, это прошлое. Поэтому и модальный нужен в прошлом."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно ли переведено?",
   "hint": "Умел вообще, много раз — *could*. Смог один раз, в конкретной ситуации — *was / were able to*. Не умел или не смог — *couldn't*. После них — глагол в начальной форме.",
   "items": [
    {
     "q": "Верно ли передан смысл?",
     "rows": [
      {
       "s": "When I was a child, I could ski. — В детстве я умел кататься на лыжах.",
       "ok": true,
       "why": "could — умел вообще. Верно.",
       "brief": "could — «умел»."
      },
      {
       "s": "We were able to stop the fire. — Мы умели тушить пожары.",
       "ok": false,
       "why": "were able to — смогли один раз: «Мы *смогли остановить* пожар».",
       "brief": "were able to — «смогли» (один раз)."
      },
      {
       "s": "He couldn't open the window. — Он не смог открыть окно.",
       "ok": true,
       "why": "couldn't — «не смог». Верно.",
       "brief": "couldn't — «не смог»."
      },
      {
       "s": "They were able to escape. — Им удалось спастись.",
       "ok": true,
       "why": "were able to — «удалось, смогли». Верно.",
       "brief": "were able to — «удалось»."
      },
      {
       "s": "She could dance well. — Она один раз смогла хорошо станцевать.",
       "ok": false,
       "why": "could — умение вообще: «Она *умела* хорошо танцевать».",
       "brief": "could — «умела»."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "*could* — умел вообще; *was / were able to* — смог один раз; *couldn't* — не умел или не смог.",
     "retry": {
      "q": "Верно ли передан смысл?",
      "rows": [
       {
        "s": "At school, my mum could play chess well. — В школе мама умела хорошо играть в шахматы.",
        "ok": true,
        "why": "could — умела вообще. Верно.",
        "brief": "could — «умела»."
       },
       {
        "s": "The doctor was able to help the boy. — Доктор умел лечить детей.",
        "ok": false,
        "why": "was able to — смог один раз: «Доктор *смог помочь* мальчику».",
        "brief": "was able to — «смог» (один раз)."
       },
       {
        "s": "I couldn't sleep last night. — Я не мог уснуть прошлой ночью.",
        "ok": true,
        "why": "couldn't — «не мог». Верно.",
        "brief": "couldn't — «не мог»."
       },
       {
        "s": "The team was able to win the match. — Команда смогла выиграть матч.",
        "ok": true,
        "why": "was able to — «смогла». Верно.",
        "brief": "was able to — «смогла»."
       },
       {
        "s": "My brother could draw well. — Мой брат один раз смог хорошо нарисовать.",
        "ok": false,
        "why": "could — умение вообще: «Мой брат *умел* хорошо рисовать».",
        "brief": "could — «умел»."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "*could* — умел вообще; *was / were able to* — смог один раз; *couldn't* — не умел или не смог."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Умел вообще, много раз — *could*. Смог один раз, в конкретной ситуации — *was / were able to*. Не умел или не смог — *couldn't*. После них — глагол в начальной форме.",
   "items": [
    {
     "ru": "Волонтёры смогли спасти черепах.",
     "words": [
      "The",
      "volunteers",
      "were",
      "able",
      "to",
      "save",
      "the",
      "turtles"
     ],
     "answer": "The volunteers were able to save the turtles.",
     "why": "Смогли один раз — *were able to save*.",
     "extra": [
      "could"
     ],
     "extraWhy": {
      "could": "Смогли один раз — were able to, а не could."
     },
     "other": "Кто + *could / couldn't / was (were) able to* + глагол + остальное.",
     "retry": {
      "ru": "Учёные смогли найти редкую лягушку.",
      "words": [
       "The",
       "scientists",
       "were",
       "able",
       "to",
       "find",
       "a",
       "rare",
       "frog"
      ],
      "answer": "The scientists were able to find a rare frog.",
      "why": "Смогли один раз — *were able to find*.",
      "extra": [
       "could"
      ],
      "extraWhy": {
       "could": "Смогли один раз — were able to, а не could."
      },
      "other": "Кто + *could / couldn't / was (were) able to* + глагол + остальное."
     }
    },
    {
     "ru": "В детстве я не умел плавать.",
     "words": [
      "I",
      "couldn't",
      "swim",
      "when",
      "I",
      "was",
      "a",
      "child"
     ],
     "answer": "I couldn't swim when I was a child.",
     "why": "Не умел — *couldn't swim*.",
     "extra": [
      "can't"
     ],
     "extraWhy": {
      "can't": "can't — о настоящем. В прошлом — couldn't."
     },
     "alt": [
      "When I was a child, I couldn't swim."
     ],
     "other": "Кто + *could / couldn't / was (were) able to* + глагол + остальное.",
     "retry": {
      "ru": "В шесть лет моя сестра не умела кататься на велосипеде.",
      "words": [
       "My",
       "sister",
       "couldn't",
       "ride",
       "a",
       "bike",
       "when",
       "she",
       "was",
       "six"
      ],
      "answer": "My sister couldn't ride a bike when she was six.",
      "why": "Не умела — *couldn't ride*.",
      "extra": [
       "can't"
      ],
      "extraWhy": {
       "can't": "can't — о настоящем. В прошлом — couldn't."
      },
      "alt": [
       "When she was six, my sister couldn't ride a bike."
      ],
      "other": "Кто + *could / couldn't / was (were) able to* + глагол + остальное."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини начало и конец",
   "say": "Подбери к началу подходящий по смыслу конец.",
   "hint": "Умел вообще, много раз — *could*. Смог один раз, в конкретной ситуации — *was / were able to*. Не умел или не смог — *couldn't*. После них — глагол в начальной форме.",
   "items": [
    {
     "pairs": [
      {
       "l": "When I was four,",
       "r": "I could already read.",
       "why": "Умение вообще: в четыре года уже *умел* читать."
      },
      {
       "l": "The river flooded the town, but everyone",
       "r": "was able to escape in time.",
       "why": "Один случай: все *смогли* вовремя спастись."
      },
      {
       "l": "It was too windy, so we",
       "r": "couldn't put up the tent.",
       "why": "Не смогли: слишком сильный ветер."
      },
      {
       "l": "The kitten climbed onto the roof, but it",
       "r": "couldn't get down.",
       "why": "Не смог: забрался, а слезть не смог."
      },
      {
       "l": "The fox was badly hurt, but the vet",
       "r": "was able to save it.",
       "why": "Один случай: ветеринар *смог* её спасти."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "When my dad was young,",
        "r": "he could run very fast.",
        "why": "Умение вообще: в молодости *умел* быстро бегать."
       },
       {
        "l": "The forest was on fire, but the firefighters",
        "r": "were able to put it out.",
        "why": "Один случай: пожарные *смогли* его потушить."
       },
       {
        "l": "The music was too loud, so I",
        "r": "couldn't hear the teacher.",
        "why": "Не смог: музыка была слишком громкой."
       },
       {
        "l": "The exam was hard, but Kate",
        "r": "was able to pass it.",
        "why": "Один случай: Кейт *смогла* его сдать."
       },
       {
        "l": "The door was locked, so they",
        "r": "couldn't get in.",
        "why": "Не смогли: дверь была заперта."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Умел вообще, много раз — *could*. Смог один раз, в конкретной ситуации — *was / were able to*. Не умел или не смог — *couldn't*. После них — глагол в начальной форме.",
   "items": [
    {
     "q": "В четырёх предложениях говорится об умении вообще. В одном — об одном конкретном успехе. Найди его.",
     "cards": [
      {
       "t": "I could swim when I was five.",
       "why": "Подходит: умел плавать вообще — could."
      },
      {
       "t": "My grandma could knit beautiful scarves.",
       "why": "Подходит: умела вязать вообще — could."
      },
      {
       "t": "The firefighters were able to save the house.",
       "why": "Лишнее: смогли спасти дом один раз, в конкретной ситуации — were able to.",
       "ok": true
      },
      {
       "t": "Tom could play the piano at the age of six.",
       "why": "Подходит: умел играть вообще — could."
      },
      {
       "t": "My dog could catch a ball in the air.",
       "why": "Подходит: умела ловить мяч вообще — could."
      }
     ],
     "why": "Умение вообще — *could*; один конкретный успех — *was / were able to*.",
     "retry": {
      "q": "В четырёх предложениях говорится об одном конкретном успехе. В одном — об умении вообще. Найди его.",
      "cards": [
       {
        "t": "The rescuers were able to find the boy.",
        "why": "Подходит: смогли найти один раз — were able to."
       },
       {
        "t": "She was able to fix the bike in an hour.",
        "why": "Подходит: смогла починить в этот раз — was able to."
       },
       {
        "t": "We were able to catch the last bus.",
        "why": "Подходит: успели на автобус в этот раз — were able to."
       },
       {
        "t": "My uncle could speak four languages.",
        "why": "Лишнее: умел говорить вообще, а не смог один раз — could.",
        "ok": true
       },
       {
        "t": "The vet was able to help the injured owl.",
        "why": "Подходит: смог помочь один раз — was able to."
       }
      ],
      "why": "Один конкретный успех — *was / were able to*; умение вообще — *could*."
     }
    }
   ]
  }
 ]
};
