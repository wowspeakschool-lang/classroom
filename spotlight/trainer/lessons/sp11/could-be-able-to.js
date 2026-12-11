/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-could-be-able-to",
 "grade": 11,
 "group": "10+",
 "module": "Module 5 · Who are you?",
 "topic": "can/could (ability past)",
 "title": "could, was able to, will be able to — умел, смог, смогу",
 "memo": {
  "rule": "В прошлом: {b:could} — *вообще умел* (много раз, долгое время); {o:was / were able to} — *смог в одном конкретном случае*. Не умел или не смог — {r:couldn't}. В будущем «смогу» — {o:will be able to}.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{b:could}\nвообще умел",
     "I {b:could} sing quite well when I was younger.\nРаньше я довольно хорошо пел."
    ],
    [
     "{o:was / were\nable to}\nсмог один раз",
     "The fire spread fast, but everyone {o:was able to} get out.\nПожар быстро разгорался, но все смогли выбраться."
    ],
    [
     "{r:couldn't}\nне умел,\nне смог",
     "I {r:couldn't} swim until I was ten.\nЯ не умел плавать до десяти лет.\nWe {r:couldn't} find the keys yesterday.\nВчера мы не смогли найти ключи."
    ],
    [
     "{o:will be\nable to}\nсмогу",
     "{o:Will} you {o:be able to} help me tomorrow?\nТы сможешь помочь мне завтра?"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "The door was locked, but we could get in through the window.",
    "good": "The door was locked, but we were able to get in through the window.",
    "why": "Смогли один раз — *were able to*, не could."
   },
   {
    "bad": "I will can come on Friday.",
    "good": "I will be able to come on Friday.",
    "why": "Будущее от can — *will be able to*."
   },
   {
    "bad": "They was able to help.",
    "good": "They were able to help.",
    "why": "they, we, you — *were* able to."
   }
  ],
  "remember": "Один конкретный успех в прошлом — {o:was / were able to}, а не could. С отрицанием проще: {r:couldn't} подходит всегда.",
  "note": "wasn't / weren't able to = couldn't: We weren't able to find the keys. = We couldn't find the keys.",
  "examples": [
   {
    "en": "I could sing quite well when I was younger.",
    "ru": "Раньше я довольно хорошо пел."
   },
   {
    "en": "The firefighters were able to save the dog.",
    "ru": "Пожарным удалось спасти собаку."
   },
   {
    "en": "I couldn't sleep last night because of the noise.",
    "ru": "Я не мог уснуть ночью из-за шума."
   },
   {
    "en": "Will you be able to help me?",
    "ru": "Ты сможешь мне помочь?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Вообще умел в прошлом — *could*. Смог в одном конкретном случае — *was / were able to* (не could). Не умел / не смог — *couldn't*. Смогу — *will be able to* (will can не бывает).",
   "items": [
    {
     "q": "When I was six, I ___ ride a bike without help.",
     "opts": [
      {
       "t": "could",
       "ok": true,
       "why": "Вообще умел в детстве — *could*."
      },
      {
       "t": "can",
       "why": "*can* — о том, что умею сейчас. А тут прошлое (when I was six): *could*."
      },
      {
       "t": "will be able to",
       "why": "*will be able to* — о будущем. А тут прошлое: *could*."
      }
     ],
     "retry": {
      "q": "My grandma ___ speak three languages when she was young.",
      "opts": [
       {
        "t": "could",
        "ok": true,
        "why": "Вообще умела в молодости — *could*."
       },
       {
        "t": "can",
        "why": "*can* — о том, что умеет сейчас. А тут прошлое (when she was young): *could*."
       },
       {
        "t": "will be able to",
        "why": "*will be able to* — о будущем. А тут прошлое: *could*."
       }
      ]
     }
    },
    {
     "q": "The fire spread quickly, but all the people in the building ___ get out.",
     "opts": [
      {
       "t": "were able to",
       "ok": true,
       "why": "Смогли в одном конкретном случае — *were able to*."
      },
      {
       "t": "could",
       "why": "Один конкретный успех — не could, а *were able to*."
      },
      {
       "t": "was able to",
       "why": "people — много, поэтому *were* able to."
      }
     ],
     "retry": {
      "q": "The road was blocked, but the ambulance ___ reach the village.",
      "opts": [
       {
        "t": "was able to",
        "ok": true,
        "why": "Смогла в одном конкретном случае — *was able to*."
       },
       {
        "t": "could",
        "why": "Один конкретный успех — не could, а *was able to*."
       },
       {
        "t": "were able to",
        "why": "the ambulance — одна, поэтому *was* able to."
       }
      ]
     }
    },
    {
     "q": "I'm busy today, but I ___ help you tomorrow.",
     "opts": [
      {
       "t": "will be able to",
       "ok": true,
       "why": "Смогу завтра — *will be able to*."
      },
      {
       "t": "will can",
       "why": "*will can* не бывает: у can нет будущего. Нужно *will be able to*."
      },
      {
       "t": "was able to",
       "why": "*was able to* — о прошлом. А тут завтра: *will be able to*."
      }
     ],
     "retry": {
      "q": "If you train hard, you ___ run a marathon next year.",
      "opts": [
       {
        "t": "will be able to",
        "ok": true,
        "why": "Сможешь в следующем году — *will be able to*."
       },
       {
        "t": "will can",
        "why": "*will can* не бывает: у can нет будущего. Нужно *will be able to*."
       },
       {
        "t": "were able to",
        "why": "*were able to* — о прошлом. А тут next year: *will be able to*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Умел или смог?",
   "say": "Как сказать это по-английски — с could или с was / were able to?",
   "hint": "Вообще умел в прошлом — *could*. Смог в одном конкретном случае — *was / were able to* (не could). Не умел / не смог — *couldn't*. Смогу — *will be able to* (will can не бывает).",
   "items": [
    {
     "cols": [
      "could — вообще умел",
      "was / were able to — смог один раз"
     ],
     "cards": [
      {
       "t": "В детстве я умел стоять на голове.",
       "c": 0,
       "why": "Вообще умел — I *could* stand on my head as a child."
      },
      {
       "t": "Вчера я смог починить велосипед.",
       "c": 1,
       "why": "Смог один раз — I *was able to* repair my bike yesterday."
      },
      {
       "t": "Мой дедушка умел играть на гитаре.",
       "c": 0,
       "why": "Вообще умел — My grandad *could* play the guitar."
      },
      {
       "t": "Пожарные смогли спасти собаку.",
       "c": 1,
       "why": "Смогли один раз — The firefighters *were able to* save the dog."
      },
      {
       "t": "В пять лет она уже умела читать.",
       "c": 0,
       "why": "Вообще умела — She *could* read at the age of five."
      },
      {
       "t": "Нам удалось найти дорогу в темноте.",
       "c": 1,
       "why": "Смогли один раз — We *were able to* find the way in the dark."
      }
     ],
     "why": "Вообще умел — *could*. Смог в одном конкретном случае — *was / were able to*.",
     "retry": {
      "cols": [
       "could — вообще умел",
       "was / were able to — смог один раз"
      ],
      "cards": [
       {
        "t": "В молодости мама умела очень быстро бегать.",
        "c": 0,
        "why": "Вообще умела — Mum *could* run very fast when she was young."
       },
       {
        "t": "Вчера мы смогли успеть на последний автобус.",
        "c": 1,
        "why": "Смогли один раз — We *were able to* catch the last bus yesterday."
       },
       {
        "t": "Наш кот умел открывать двери.",
        "c": 0,
        "why": "Вообще умел — Our cat *could* open doors."
       },
       {
        "t": "Врачам удалось спасти мальчика.",
        "c": 1,
        "why": "Смогли один раз — The doctors *were able to* save the boy."
       },
       {
        "t": "В школе я умел решать любые задачи.",
        "c": 0,
        "why": "Вообще умел — At school I *could* solve any problem."
       },
       {
        "t": "Тому удалось сдать экзамен с первого раза.",
        "c": 1,
        "why": "Смог один раз — Tom *was able to* pass the exam the first time."
       }
      ],
      "why": "Вообще умел — *could*. Смог в одном конкретном случае — *was / were able to*."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши по подсказке",
   "say": "Впиши could / couldn't / was (were) able to / will be able to — по подсказке в скобках.",
   "hint": "Вообще умел в прошлом — *could*. Смог в одном конкретном случае — *was / were able to* (не could). Не умел / не смог — *couldn't*. Смогу — *will be able to* (will can не бывает).",
   "items": [
    {
     "q": "There was a lot of noise outside, so I ___ sleep last night. (не смог)",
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
        "can't"
       ],
       "why": "*can't* — о настоящем. А тут прошлое (last night): *couldn't*."
      },
      {
       "a": [
        "didn't can"
       ],
       "why": "Так не говорят: прошедшее от can — *couldn't*."
      }
     ],
     "other": "Не смог / не умел — couldn't.",
     "retry": {
      "q": "It was so foggy that we ___ see the road. (не могли)",
      "answers": [
       "couldn't",
       "could not",
       "weren't able to",
       "were not able to"
      ],
      "why": "Не могли — *couldn't* (или weren't able to).",
      "wrong": [
       {
        "a": [
         "can't"
        ],
        "why": "*can't* — о настоящем. А тут прошлое (it was so foggy): *couldn't*."
       },
       {
        "a": [
         "didn't can"
        ],
        "why": "Так не говорят: прошедшее от can — *couldn't*."
       }
      ],
      "other": "Не смог / не умел — couldn't."
     }
    },
    {
     "q": "The exam was difficult, but Kate ___ answer all the questions. (смогла)",
     "answers": [
      "was able to"
     ],
     "why": "Смогла в одном конкретном случае — *was able to*.",
     "wrong": [
      {
       "a": [
        "could"
       ],
       "why": "Один конкретный успех — не could, а *was able to*."
      },
      {
       "a": [
        "were able to"
       ],
       "why": "Kate — одна, поэтому *was* able to."
      }
     ],
     "other": "Смог один раз — was / were able to.",
     "retry": {
      "q": "The car broke down, but we ___ get to the airport on time. (смогли)",
      "answers": [
       "were able to"
      ],
      "why": "Смогли в одном конкретном случае — *were able to*.",
      "wrong": [
       {
        "a": [
         "could"
        ],
        "why": "Один конкретный успех — не could, а *were able to*."
       },
       {
        "a": [
         "was able to"
        ],
        "why": "we — поэтому *were* able to."
       }
      ],
      "other": "Смог один раз — was / were able to."
     }
    },
    {
     "q": "Don't worry, the doctor ___ see you tomorrow morning. (сможет, be able to)",
     "answers": [
      "will be able to",
      "'ll be able to"
     ],
     "why": "Сможет завтра — *will be able to*.",
     "wrong": [
      {
       "a": [
        "will can"
       ],
       "why": "*will can* не бывает: у can нет будущего. Нужно *will be able to*."
      },
      {
       "a": [
        "is able to"
       ],
       "why": "*is able to* — «может сейчас». А тут завтра: *will be able to*."
      }
     ],
     "other": "Смогу — will be able to.",
     "retry": {
      "q": "I hope I ___ visit you next summer. (смогу, be able to)",
      "answers": [
       "will be able to",
       "'ll be able to"
      ],
      "why": "Смогу следующим летом — *will be able to*.",
      "wrong": [
       {
        "a": [
         "will can"
        ],
        "why": "*will can* не бывает: у can нет будущего. Нужно *will be able to*."
       },
       {
        "a": [
         "am able to"
        ],
        "why": "*am able to* — «могу сейчас». А тут next summer: *will be able to*."
       }
      ],
      "other": "Смогу — will be able to."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Пожар на Грин-стрит",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "Вообще умел в прошлом — *could*. Смог в одном конкретном случае — *was / were able to* (не could). Не умел / не смог — *couldn't*. Смогу — *will be able to* (will can не бывает).",
   "items": [
    {
     "names": [
      "Mia",
      "Dan"
     ],
     "scene": "Мия и Дэн обсуждают пожар в многоквартирном доме по соседству.",
     "lines": [
      {
       "who": 0,
       "t": "Did you hear about the fire in the flats on Green Street?"
      },
      {
       "who": 1,
       "t": "Yes! Luckily, all the people ___ get out in time.",
       "opts": [
        {
         "t": "were able to",
         "ok": true,
         "why": "Смогли в одном конкретном случае — *were able to*."
        },
        {
         "t": "could",
         "why": "Один конкретный успех — не could, а *were able to*."
        }
       ]
      },
      {
       "who": 0,
       "t": "But old Mrs Hill on the top floor ___ walk down the stairs. She's got a bad leg.",
       "opts": [
        {
         "t": "couldn't",
         "ok": true,
         "why": "Не смогла — *couldn't*."
        },
        {
         "t": "can't",
         "why": "*can't* — о настоящем. А пожар был в прошлом: *couldn't*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I know. A firefighter carried her down. He ___ get her out in two minutes!",
       "opts": [
        {
         "t": "was able to",
         "ok": true,
         "why": "Смог в одном конкретном случае — *was able to*."
        },
        {
         "t": "could",
         "why": "Один конкретный успех — не could, а *was able to*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Amazing! When will the families go back home?"
      },
      {
       "who": 1,
       "t": "They ___ return next month, I think.",
       "opts": [
        {
         "t": "will be able to",
         "ok": true,
         "why": "Смогут в будущем — *will be able to*."
        },
        {
         "t": "will can",
         "why": "*will can* не бывает. Будущее от can — *will be able to*."
        }
       ]
      }
     ],
     "why": "Смог один раз — *was / were able to*; не смог — *couldn't*; сможет — *will be able to*.",
     "retry": {
      "names": [
       "Leo",
       "Anna"
      ],
      "scene": "Лео рассказывает Анне, как его семья заблудилась в горах.",
      "lines": [
       {
        "who": 0,
        "t": "Last weekend we got lost in the mountains. The fog was terrible."
       },
       {
        "who": 1,
        "t": "Oh no! ___ you see the path?",
        "opts": [
         {
          "t": "Could",
          "ok": true,
          "why": "Вопрос «могли ли вы видеть» — *Could* you see…?"
         },
         {
          "t": "Can",
          "why": "*Can* — о настоящем. А это было в прошлые выходные: *Could*."
         }
        ]
       },
       {
        "who": 0,
        "t": "No, we ___ see anything at all!",
        "opts": [
         {
          "t": "couldn't",
          "ok": true,
          "why": "Не могли — *couldn't*."
         },
         {
          "t": "can't",
          "why": "*can't* — о настоящем. А это было в прошлом: *couldn't*."
         }
        ]
       },
       {
        "who": 1,
        "t": "So how did you get home?"
       },
       {
        "who": 0,
        "t": "Dad had a map on his phone, so we ___ find the way back.",
        "opts": [
         {
          "t": "were able to",
          "ok": true,
          "why": "Смогли в одном конкретном случае — *were able to*."
         },
         {
          "t": "could",
          "why": "Один конкретный успех — не could, а *were able to*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Phew! I hope you ___ go again soon — in better weather.",
        "opts": [
         {
          "t": "will be able to",
          "ok": true,
          "why": "Сможете в будущем — *will be able to*."
         },
         {
          "t": "will can",
          "why": "*will can* не бывает. Будущее от can — *will be able to*."
         }
        ]
       }
      ],
      "why": "Не смогли — *couldn't*; смогли один раз — *were able to*; сможете — *will be able to*."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши предложение, как сказано в задании. Смысл должен остаться тем же.",
   "hint": "Вообще умел в прошлом — *could*. Смог в одном конкретном случае — *was / were able to* (не could). Не умел / не смог — *couldn't*. Смогу — *will be able to* (will can не бывает).",
   "items": [
    {
     "src": "We didn't know the way, but in the end we found the hotel.",
     "task": "Начни так: In the end we …",
     "answers": [
      "In the end we were able to find the hotel."
     ],
     "why": "Смогли в одном конкретном случае — *we were able to find* the hotel.",
     "wrong": [
      {
       "a": [
        "In the end we could find the hotel."
       ],
       "why": "Один конкретный успех — не could, а *were able to*."
      },
      {
       "a": [
        "In the end we was able to find the hotel."
       ],
       "why": "we — *were* able to."
      }
     ],
     "other": "Смог один раз — was / were able to + глагол.",
     "retry": {
      "src": "The test was hard, but in the end I passed it.",
      "task": "Начни так: In the end I … the test.",
      "answers": [
       "In the end I was able to pass the test."
      ],
      "why": "Смог в одном конкретном случае — *I was able to pass* the test.",
      "wrong": [
       {
        "a": [
         "In the end I could pass the test."
        ],
        "why": "Один конкретный успех — не could, а *was able to*."
       },
       {
        "a": [
         "In the end I were able to pass the test."
        ],
        "why": "I — *was* able to."
       }
      ],
      "other": "Смог один раз — was / were able to + глагол."
     }
    },
    {
     "src": "Can you come to my party on Saturday?",
     "task": "Начни так: Will you …",
     "answers": [
      "Will you be able to come to my party on Saturday?"
     ],
     "why": "Будущее от can — *Will you be able to come*…?",
     "wrong": [
      {
       "a": [
        "Will you can come to my party on Saturday?"
       ],
       "why": "*will can* не бывает. Нужно *will be able to*."
      },
      {
       "a": [
        "Will you able to come to my party on Saturday?"
       ],
       "why": "Не хватает be: Will you *be able to*…?"
      }
     ],
     "other": "Will + кто + be able to + глагол?",
     "retry": {
      "src": "Can your brother help us next week?",
      "task": "Начни так: Will your brother …",
      "answers": [
       "Will your brother be able to help us next week?"
      ],
      "why": "Будущее от can — *Will your brother be able to help*…?",
      "wrong": [
       {
        "a": [
         "Will your brother can help us next week?"
        ],
        "why": "*will can* не бывает. Нужно *will be able to*."
       },
       {
        "a": [
         "Will your brother able to help us next week?"
        ],
        "why": "Не хватает be: *be able to*."
       }
      ],
      "other": "Will + кто + be able to + глагол?"
     }
    },
    {
     "src": "When I was five, I didn't know how to swim.",
     "task": "Начни так: When I was five, I …",
     "answers": [
      "When I was five, I couldn't swim.",
      "When I was five, I could not swim.",
      "When I was five, I wasn't able to swim."
     ],
     "why": "Не умел в детстве — *I couldn't swim*.",
     "wrong": [
      {
       "a": [
        "When I was five, I can't swim."
       ],
       "why": "*can't* — о настоящем. А тут прошлое: *couldn't*."
      },
      {
       "a": [
        "When I was five, I didn't can swim."
       ],
       "why": "Так не говорят: прошедшее от can — *couldn't*."
      }
     ],
     "other": "Не умел — couldn't + глагол.",
     "retry": {
      "src": "When my dad was young, he didn't know how to use a computer.",
      "task": "Начни так: When my dad was young, he …",
      "answers": [
       "When my dad was young, he couldn't use a computer.",
       "When my dad was young, he could not use a computer.",
       "When my dad was young, he wasn't able to use a computer."
      ],
      "why": "Не умел в молодости — *he couldn't use* a computer.",
      "wrong": [
       {
        "a": [
         "When my dad was young, he can't use a computer."
        ],
        "why": "*can't* — о настоящем. А тут прошлое: *couldn't*."
       },
       {
        "a": [
         "When my dad was young, he didn't can use a computer."
        ],
        "why": "Так не говорят: прошедшее от can — *couldn't*."
       }
      ],
      "other": "Не умел — couldn't + глагол."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "Вообще умел в прошлом — *could*. Смог в одном конкретном случае — *was / were able to* (не could). Не умел / не смог — *couldn't*. Смогу — *will be able to* (will can не бывает).",
   "items": [
    {
     "s": "The door was locked, but we could climb in through the window.",
     "bad": 6,
     "fix": [
      "were able to"
     ],
     "why": "Смогли в одном конкретном случае — *were able to*, не could.",
     "wrong": [
      {
       "a": [
        "was able to"
       ],
       "why": "we — *were* able to."
      }
     ],
     "pick": {
      "3": "locked — верно. Ошибка в could: это один конкретный успех."
     },
     "retry": {
      "s": "The bus was late, but I could catch my train.",
      "bad": 6,
      "fix": [
       "was able to"
      ],
      "why": "Смог в одном конкретном случае — *was able to*, не could.",
      "wrong": [
       {
        "a": [
         "were able to"
        ],
        "why": "I — *was* able to."
       }
      ],
      "pick": {
       "3": "late — верно. Ошибка в could: это один конкретный успех."
      }
     }
    },
    {
     "s": "I will can come on Friday.",
     "bad": 2,
     "fix": [
      "be able to"
     ],
     "why": "У can нет будущего: will *be able to*.",
     "wrong": [
      {
       "a": [
        "could"
       ],
       "why": "*will could* тоже не бывает: will *be able to*."
      }
     ],
     "pick": {
      "1": "will — верно: речь о будущем. Ошибка в can."
     },
     "retry": {
      "s": "We will can meet after school tomorrow.",
      "bad": 2,
      "fix": [
       "be able to"
      ],
      "why": "У can нет будущего: will *be able to*.",
      "wrong": [
       {
        "a": [
         "could"
        ],
        "why": "*will could* тоже не бывает: will *be able to*."
       }
      ],
      "pick": {
       "1": "will — верно: речь о будущем. Ошибка в can."
      }
     }
    },
    {
     "s": "The firefighters was able to save the cat.",
     "bad": 2,
     "fix": [
      "were"
     ],
     "why": "firefighters — много: *were* able to.",
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "Это было в прошлом: *were* able to."
      }
     ],
     "pick": {
      "3": "able — верно. Ошибка в was: firefighters — много."
     },
     "retry": {
      "s": "My parents was able to buy a bigger flat last year.",
      "bad": 2,
      "fix": [
       "were"
      ],
      "why": "parents — двое: *were* able to.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "Это было в прошлом (last year): *were* able to."
       }
      ],
      "pick": {
       "3": "able — верно. Ошибка в was: parents — много."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Вообще умел в прошлом — *could*. Смог в одном конкретном случае — *was / were able to* (не could). Не умел / не смог — *couldn't*. Смогу — *will be able to* (will can не бывает).",
   "items": [
    {
     "q": "Правильно ли составлено каждое предложение?",
     "rows": [
      {
       "s": "When I was ten, I could play the piano.",
       "ok": true,
       "why": "Верно: вообще умел в детстве — could.",
       "brief": "could — умел вообще."
      },
      {
       "s": "The firefighters could save everyone yesterday.",
       "ok": false,
       "why": "Один конкретный успех — *The firefighters were able to save everyone yesterday.*",
       "brief": "Один раз — were able to."
      },
      {
       "s": "I couldn't find my keys this morning.",
       "ok": true,
       "why": "Верно: не смог — couldn't (подходит и для одного случая).",
       "brief": "couldn't — всегда можно."
      },
      {
       "s": "Will you can help me?",
       "ok": false,
       "why": "*will can* не бывает: *Will you be able to help me?*",
       "brief": "Будущее — will be able to."
      },
      {
       "s": "She was able to swim across the river last summer.",
       "ok": true,
       "why": "Верно: смогла один раз — was able to.",
       "brief": "was able to — один раз."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Умел вообще — *could*; смог один раз — *was / were able to*; не смог — *couldn't*; смогу — *will be able to*.",
     "retry": {
      "q": "Правильно ли составлено каждое предложение?",
      "rows": [
       {
        "s": "My grandad could fix any car.",
        "ok": true,
        "why": "Верно: вообще умел — could.",
        "brief": "could — умел вообще."
       },
       {
        "s": "We could catch the last train yesterday, so we got home on time.",
        "ok": false,
        "why": "Один конкретный успех — *We were able to catch the last train.*",
        "brief": "Один раз — were able to."
       },
       {
        "s": "It was so dark that we couldn't see anything.",
        "ok": true,
        "why": "Верно: не могли — couldn't.",
        "brief": "couldn't — всегда можно."
       },
       {
        "s": "They will can visit us in June.",
        "ok": false,
        "why": "*will can* не бывает: *They will be able to visit us in June.*",
        "brief": "Будущее — will be able to."
       },
       {
        "s": "The doctors were able to save the boy.",
        "ok": true,
        "why": "Верно: смогли один раз — were able to.",
        "brief": "were able to — один раз."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Умел вообще — *could*; смог один раз — *was / were able to*; не смог — *couldn't*; смогу — *will be able to*."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Смог один раз",
   "say": "Нажми на was / were в выражениях со значением «смог один раз» (в was able to — нажми на was).",
   "hint": "Вообще умел в прошлом — *could*. Смог в одном конкретном случае — *was / were able to* (не could). Не умел / не смог — *couldn't*. Смогу — *will be able to* (will can не бывает).",
   "items": [
    {
     "task": "Нажми на was / were в выражениях, которые значат «смог один раз».",
     "text": "When my grandad was young, he could run very fast. One day there was a fire in his village. He was able to carry two children out of a burning house. Later the firemen were able to save the house too. Now he can't run, but he can still tell this story.",
     "ok": [
      20,
      34
     ],
     "notes": {
      "6": "could run very fast — вообще умел, а не один случай.",
      "43": "can't run — о том, что сейчас, а не успех в прошлом."
     },
     "why": "*was able to carry, were able to save* — смогли в одном конкретном случае. could run — вообще умел.",
     "retry": {
      "task": "Нажми на was / were в выражениях, которые значат «смог один раз».",
      "text": "My sister could read when she was four. Last week she took part in a reading competition. The texts were difficult, but she was able to answer every question. Her friends were able to win prizes too. Next year she will be able to take part in the national competition.",
      "ok": [
       23,
       31
      ],
      "notes": {
       "2": "could read — вообще умела, а не один случай.",
       "40": "will be able to — о будущем, а не о прошлом."
      },
      "why": "*was able to answer, were able to win* — смогли в одном конкретном случае. could read — вообще умела; will be able to — будущее."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Вообще умел в прошлом — *could*. Смог в одном конкретном случае — *was / were able to* (не could). Не умел / не смог — *couldn't*. Смогу — *will be able to* (will can не бывает).",
   "items": [
    {
     "ru": "Ты сможешь помочь мне завтра?",
     "words": [
      "will",
      "you",
      "be",
      "able",
      "to",
      "help",
      "me",
      "tomorrow"
     ],
     "answer": "Will you be able to help me tomorrow?",
     "why": "Будущее от can — *Will you be able to* + глагол?",
     "extra": [
      "can"
     ],
     "extraWhy": {
      "can": "*will can* не бывает. Будущее от can — be able to."
     },
     "retry": {
      "ru": "Он сможет приехать в пятницу.",
      "words": [
       "he",
       "will",
       "be",
       "able",
       "to",
       "come",
       "on",
       "Friday"
      ],
      "answer": "He will be able to come on Friday.",
      "why": "Будущее от can — *will be able to* + глагол.",
      "extra": [
       "can"
      ],
      "extraWhy": {
       "can": "*will can* не бывает. Будущее от can — be able to."
      }
     }
    },
    {
     "ru": "Мы смогли найти дорогу.",
     "words": [
      "we",
      "were",
      "able",
      "to",
      "find",
      "the",
      "way"
     ],
     "answer": "We were able to find the way.",
     "why": "Смогли один раз — *were able to* + глагол.",
     "extra": [
      "was"
     ],
     "extraWhy": {
      "was": "we — *were* able to, а не was."
     },
     "retry": {
      "ru": "Они смогли починить крышу.",
      "words": [
       "they",
       "were",
       "able",
       "to",
       "repair",
       "the",
       "roof"
      ],
      "answer": "They were able to repair the roof.",
      "why": "Смогли один раз — *were able to* + глагол.",
      "extra": [
       "could"
      ],
      "extraWhy": {
       "could": "Один конкретный успех — не could, а *were able to*."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Вообще умел в прошлом — *could*. Смог в одном конкретном случае — *was / were able to* (не could). Не умел / не смог — *couldn't*. Смогу — *will be able to* (will can не бывает).",
   "items": [
    {
     "q": "Четыре предложения — о том, что человек вообще умел. Одно — об успехе в одном конкретном случае. Найди его.",
     "cards": [
      {
       "t": "I could swim when I was five.",
       "why": "Подходит: вообще умел в детстве."
      },
      {
       "t": "My dad could play the guitar.",
       "why": "Подходит: вообще умел."
      },
      {
       "t": "She could speak French as a child.",
       "why": "Подходит: вообще умела в детстве."
      },
      {
       "t": "We were able to catch the last bus.",
       "why": "Лишнее: «Мы смогли успеть на последний автобус» — один конкретный случай.",
       "ok": true
      },
      {
       "t": "Grandma could dance very well.",
       "why": "Подходит: вообще умела."
      }
     ],
     "why": "Вообще умел — *could*. Смог в одном конкретном случае — *was / were able to*.",
     "retry": {
      "q": "Четыре предложения — о том, что человек вообще умел. Одно — об успехе в одном конкретном случае. Найди его.",
      "cards": [
       {
        "t": "He could draw very well at school.",
        "why": "Подходит: вообще умел в школе."
       },
       {
        "t": "Our dog could open the fridge.",
        "why": "Подходит: вообще умела."
       },
       {
        "t": "Tom was able to fix the TV yesterday.",
        "why": "Лишнее: «Вчера Том смог починить телевизор» — один конкретный случай.",
        "ok": true
       },
       {
        "t": "My mum could sing beautifully.",
        "why": "Подходит: вообще умела."
       },
       {
        "t": "I could read at the age of four.",
        "why": "Подходит: вообще умел в четыре года."
       }
      ],
      "why": "Вообще умел — *could*. Смог в одном конкретном случае — *was / were able to*."
     }
    }
   ]
  }
 ]
};
