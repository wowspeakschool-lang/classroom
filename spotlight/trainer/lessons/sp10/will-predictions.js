/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-will-predictions",
 "grade": 10,
 "group": "10+",
 "module": "Module 3 · Schooldays & Work",
 "topic": "Future Simple (will)",
 "title": "will: предсказания и решения в момент речи",
 "video": "10+/10+/Future tenses + school and jobs/11.09 Future tenses + school and jobs.mp4",
 "memo": {
  "rule": "*will* + глагол — когда *предсказываешь* будущее (так думаешь, но точно не знаешь) и когда *решаешь прямо сейчас*, в момент разговора.",
  "table": {
   "head": [
    "",
    "Как",
    "Пример"
   ],
   "rows": [
    [
     "Предсказание —\nмоё мнение",
     "{p:I think / believe / expect / imagine}\n{p:I'm sure} + {b:will}",
     "{p:I think} you{b:'ll} get the job.\nДумаю, ты получишь эту работу."
    ],
    [
     "Предсказание —\nдогадка",
     "{b:will} {p:probably} + V\n{p:Perhaps} … {b:will} + V",
     "She{b:'ll} {p:probably} pass.\nОна, наверное, сдаст."
    ],
    [
     "Решение\nв момент речи",
     "{b:I'll} + V\n(не планировал(а) заранее)",
     "I'm tired. I{b:'ll} take a break.\nЯ устал. Сделаю перерыв."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "I think she passes the exam.",
    "good": "I think she'll pass the exam.",
    "why": "Предсказание о будущем — *will* + V."
   },
   {
    "bad": "He'll be probably late.",
    "good": "He'll probably be late.",
    "why": "*probably* — между will и глаголом."
   },
   {
    "bad": "The phone's ringing. I answer it.",
    "good": "The phone's ringing. I'll answer it.",
    "why": "Решил(а) прямо сейчас — *I'll*."
   }
  ],
  "remember": "Ты не планировал(а) заранее, а решил(а) прямо сейчас — {b:I'll} + V: I'll open the window. I'll have the soup.",
  "note": "probably обычно стоит сразу после will: It'll probably rain. Perhaps — в начале: Perhaps it'll rain.",
  "examples": [
   {
    "en": "I believe robots will do many jobs in the future.",
    "ru": "Я верю, что в будущем роботы будут выполнять много работы."
   },
   {
    "en": "I'm sure you'll love your new school.",
    "ru": "Я уверена, тебе понравится твоя новая школа."
   },
   {
    "en": "The exam will probably be difficult.",
    "ru": "Экзамен, наверное, будет трудным."
   },
   {
    "en": "It's cold in here. I'll close the window.",
    "ru": "Здесь холодно. Я закрою окно. (решил прямо сейчас)"
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Предсказание или решение?",
   "say": "Разложи фразы по столбикам.",
   "hint": "Предсказание — мнение или догадка о будущем (I think, I'm sure, probably…). Решение в момент речи — что-то случилось, и ты сразу решаешь: *I'll…*",
   "items": [
    {
     "cols": [
      "Предсказание",
      "Решение в момент речи"
     ],
     "why": "I think / I'm sure / probably + will — предсказание. I'll + V сразу в ответ на ситуацию — решение в момент речи.",
     "cards": [
      {
       "t": "I think the exam will be difficult.",
       "c": 0,
       "why": "*I think… will be* — мнение о будущем, предсказание."
      },
      {
       "t": "It's cold in here. I'll close the window.",
       "c": 1,
       "why": "Стало холодно — человек сразу решает: *I'll close*."
      },
      {
       "t": "Our team will probably win the debate.",
       "c": 0,
       "why": "*will probably win* — догадка о будущем."
      },
      {
       "t": "You've forgotten your pen? I'll lend you mine.",
       "c": 1,
       "why": "Узнал о проблеме — сразу решил: *I'll lend*."
      },
      {
       "t": "I'm sure you'll love your new school.",
       "c": 0,
       "why": "*I'm sure… you'll love* — уверенное предсказание."
      },
      {
       "t": "This coffee's cold. I'll make a new one.",
       "c": 1,
       "why": "Кофе остыл — решение прямо сейчас: *I'll make*."
      }
     ],
     "retry": {
      "cols": [
       "Предсказание",
       "Решение в момент речи"
      ],
      "why": "I expect / I believe / perhaps + will — предсказание. I'll + V сразу в ответ на ситуацию — решение в момент речи.",
      "cards": [
       {
        "t": "I expect the results will be ready on Friday.",
        "c": 0,
        "why": "*I expect… will be* — предсказание."
       },
       {
        "t": "I'm thirsty. I'll get some water.",
        "c": 1,
        "why": "Захотелось пить — решение сейчас: *I'll get*."
       },
       {
        "t": "Perhaps Jane will become a famous writer.",
        "c": 0,
        "why": "*Perhaps… will become* — догадка о будущем."
       },
       {
        "t": "These shoes are nice. I'll take them.",
        "c": 1,
        "why": "В магазине решил прямо сейчас: *I'll take them*."
       },
       {
        "t": "I believe robots will do many jobs in the future.",
        "c": 0,
        "why": "*I believe… will do* — мнение о будущем."
       },
       {
        "t": "The printer isn't working. I'll call the technician.",
        "c": 1,
        "why": "Принтер сломался — решение сейчас: *I'll call*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Мнение о будущем и решение прямо сейчас — *will* + V. *probably* стоит между will и глаголом.",
   "items": [
    {
     "q": "Don't worry about the interview. I'm sure you ___ the job.",
     "opts": [
      {
       "t": "will get",
       "ok": true,
       "why": "Уверенное предсказание: *I'm sure you will get…*"
      },
      {
       "t": "get",
       "why": "*you get* — о том, что бывает обычно. О будущем: *will get*."
      },
      {
       "t": "are getting",
       "why": "*are getting* — о том, что происходит сейчас или уже договорено. Предсказание — *will get*."
      }
     ],
     "retry": {
      "q": "Ben has studied really hard. I think he ___ the exam easily.",
      "opts": [
       {
        "t": "will pass",
        "ok": true,
        "why": "Мнение о будущем: *I think he will pass…*"
       },
       {
        "t": "passes",
        "why": "*passes* — о том, что бывает обычно. О будущем: *will pass*."
       },
       {
        "t": "is passing",
        "why": "*is passing* — о том, что происходит сейчас. Предсказание — *will pass*."
       }
      ]
     }
    },
    {
     "q": "The phone's ringing! — OK, ___ it.",
     "opts": [
      {
       "t": "I'll answer",
       "ok": true,
       "why": "Решение в момент речи: телефон зазвонил — *I'll answer it*."
      },
      {
       "t": "I answer",
       "why": "*I answer* — о том, что бывает обычно. Решаешь сейчас — *I'll answer*."
      },
      {
       "t": "I'm going to answer",
       "why": "*going to* — для того, что решено заранее. Здесь решаешь в момент речи: *I'll answer*."
      }
     ],
     "retry": {
      "q": "I've forgotten my calculator! — Don't worry, ___ you mine.",
      "opts": [
       {
        "t": "I'll lend",
        "ok": true,
        "why": "Решение в момент речи: узнал о проблеме — *I'll lend you mine*."
       },
       {
        "t": "I lend",
        "why": "*I lend* — о том, что бывает обычно. Решаешь сейчас — *I'll lend*."
       },
       {
        "t": "I'm going to lend",
        "why": "*going to* — для того, что решено заранее. Здесь решаешь в момент речи: *I'll lend*."
       }
      ]
     }
    },
    {
     "q": "The traffic is terrible. We ___ be late for the lesson.",
     "opts": [
      {
       "t": "will probably",
       "ok": true,
       "why": "Догадка о будущем: *will probably be* — «наверное, опоздаем»."
      },
      {
       "t": "probably",
       "why": "Без will о будущем не скажешь: *will probably be*."
      },
      {
       "t": "will probably to",
       "why": "После will — без to: *will probably be*."
      }
     ],
     "retry": {
      "q": "Tom always forgets his homework. He ___ forget it again tomorrow.",
      "opts": [
       {
        "t": "will probably",
        "ok": true,
        "why": "Догадка о будущем: *will probably forget*."
       },
       {
        "t": "probably",
        "why": "Без will о будущем не скажешь: *will probably forget*."
       },
       {
        "t": "will probably to",
        "why": "После will — без to: *will probably forget*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди слова-сигналы",
   "hint": "Ищи слова мнения и догадки: *think, believe, expect, imagine, sure, probably, perhaps*. Само will отмечать не нужно.",
   "items": [
    {
     "task": "Нажми на слова, которые показывают, что это мнение или догадка о будущем.",
     "text": "Mia: I think the biology test will be easy. I'm sure I'll pass it. Max will probably get a good mark too.",
     "ok": [
      2,
      10,
      16
     ],
     "notes": {
      "6": "will — сама форма будущего. Отметить нужно слово мнения или догадки.",
      "11": "I'll — сама форма будущего. Отметить нужно слово мнения.",
      "15": "will — сама форма будущего. Отметить нужно слово догадки рядом.",
      "9": "I'm — часть фразы I'm sure; отметить нужно sure.",
      "2": "think — «думаю»: мнение о будущем.",
      "10": "sure — «уверена»: уверенное предсказание.",
      "16": "probably — «наверное»: догадка."
     },
     "why": "Слова *think, sure, probably* показывают, что говорящий предсказывает будущее, а не знает точно.",
     "retry": {
      "task": "Нажми на слова, которые показывают, что это мнение или догадка о будущем.",
      "text": "Dad: I expect the new school will be great. Perhaps you'll make lots of friends. I believe you'll love it.",
      "ok": [
       2,
       9,
       16
      ],
      "notes": {
       "6": "will — сама форма будущего. Отметить нужно слово мнения.",
       "10": "you'll — сама форма будущего. Отметить нужно слово догадки.",
       "17": "you'll — сама форма будущего. Отметить нужно слово мнения.",
       "2": "expect — «ожидаю, думаю»: мнение о будущем.",
       "9": "Perhaps — «возможно»: догадка.",
       "16": "believe — «верю»: мнение о будущем."
      },
      "why": "Слова *expect, perhaps, believe* показывают, что говорящий предсказывает будущее, а не знает точно."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши will + глагол из скобок. Короткую форму 'll тоже засчитаем.",
   "hint": "Мнение о будущем и решение прямо сейчас — *will* + V. probably обычно стоит между will и глаголом.",
   "items": [
    {
     "q": "I think robots ___ (do) many jobs in the future.",
     "answers": [
      "will do"
     ],
     "why": "Мнение о будущем: *I think… will do*.",
     "wrong": [
      {
       "a": [
        "do"
       ],
       "why": "Без will это о том, что бывает обычно. О будущем — *will do*."
      },
      {
       "a": [
        "will does",
        "will to do"
       ],
       "why": "После will — глагол без -s и без to: *will do*."
      },
      {
       "a": [
        "are doing"
       ],
       "why": "*are doing* — о том, что происходит сейчас. Предсказание — *will do*."
      }
     ],
     "other": "Нужно will + do.",
     "retry": {
      "q": "I believe more people ___ (work) from home in ten years.",
      "answers": [
       "will work"
      ],
      "why": "Мнение о будущем: *I believe… will work*.",
      "wrong": [
       {
        "a": [
         "work"
        ],
        "why": "Без will это о том, что бывает обычно. О будущем — *will work*."
       },
       {
        "a": [
         "will works",
         "will to work"
        ],
        "why": "После will — глагол без -s и без to: *will work*."
       },
       {
        "a": [
         "are working"
        ],
        "why": "*are working* — о том, что происходит сейчас. Предсказание — *will work*."
       }
      ],
      "other": "Нужно will + work."
     }
    },
    {
     "q": "I'm hungry. I ___ (make) a sandwich.",
     "answers": [
      "'ll make",
      "will make"
     ],
     "why": "Решение в момент речи: проголодался — *I'll make*.",
     "wrong": [
      {
       "a": [
        "make"
       ],
       "why": "*I make* — о том, что бывает обычно. Решаешь сейчас — *I'll make*."
      },
      {
       "a": [
        "am making",
        "'m making"
       ],
       "why": "*I'm making* — ты уже делаешь бутерброд. А здесь ты только что решил(а): *I'll make*."
      },
      {
       "a": [
        "'ll makes",
        "will makes",
        "'ll to make",
        "will to make"
       ],
       "why": "После will — глагол без -s и без to: *'ll make*."
      }
     ],
     "other": "Нужно 'll (will) + make.",
     "retry": {
      "q": "It's dark in here. I ___ (turn) on the light.",
      "answers": [
       "'ll turn",
       "will turn"
      ],
      "why": "Решение в момент речи: темно — *I'll turn on*.",
      "wrong": [
       {
        "a": [
         "turn"
        ],
        "why": "*I turn* — о том, что бывает обычно. Решаешь сейчас — *I'll turn*."
       },
       {
        "a": [
         "am turning",
         "'m turning"
        ],
        "why": "*I'm turning* — ты уже это делаешь. А здесь ты только что решил(а): *I'll turn*."
       },
       {
        "a": [
         "'ll turns",
         "will turns",
         "'ll to turn",
         "will to turn"
        ],
        "why": "После will — глагол без -s и без to: *'ll turn*."
       }
      ],
      "other": "Нужно 'll (will) + turn."
     }
    },
    {
     "q": "Our new teacher seems strict. She ___ (probably / give) us a lot of homework.",
     "answers": [
      "will probably give",
      "'ll probably give",
      "probably will give"
     ],
     "why": "Догадка о будущем: *will probably give* — probably между will и глаголом.",
     "wrong": [
      {
       "a": [
        "will give probably"
       ],
       "why": "*probably* ставят между will и глаголом: *will probably give*."
      },
      {
       "a": [
        "probably gives",
        "probably give"
       ],
       "why": "Без will о будущем не скажешь: *will probably give*."
      },
      {
       "a": [
        "will probably gives"
       ],
       "why": "После will -s не ставят: *will probably give*."
      }
     ],
     "other": "Нужно will + probably + give.",
     "retry": {
      "q": "The bus is always late. It ___ (probably / be) late again today.",
      "answers": [
       "will probably be",
       "'ll probably be",
       "probably will be"
      ],
      "why": "Догадка о будущем: *will probably be* — probably между will и глаголом.",
      "wrong": [
       {
        "a": [
         "will be probably"
        ],
        "why": "*probably* ставят между will и глаголом: *will probably be*."
       },
       {
        "a": [
         "probably is",
         "probably be"
        ],
        "why": "Без will о будущем не скажешь: *will probably be*."
       },
       {
        "a": [
         "will probably is"
        ],
        "why": "После will — начальная форма *be*."
       }
      ],
      "other": "Нужно will + probably + be."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В школьной столовой",
   "hint": "Решаешь прямо сейчас — *I'll + V*. Мнение или уверенность о будущем — *I think / I'm sure + will*.",
   "items": [
    {
     "names": [
      "Leo",
      "Ella"
     ],
     "scene": "Лео и Элла обедают перед экзаменом по истории.",
     "lines": [
      {
       "who": 1,
       "t": "What do you want, Leo? There's pizza or pasta."
      },
      {
       "who": 0,
       "t": "Hmm… ___ the pasta, please.",
       "opts": [
        {
         "t": "I'll have",
         "ok": true,
         "why": "Лео решает прямо сейчас: *I'll have the pasta*."
        },
        {
         "t": "I have",
         "why": "*I have* — о том, что бывает обычно. Решение в момент речи — *I'll have*."
        },
        {
         "t": "I had",
         "why": "*I had* — о прошлом. Лео решает сейчас: *I'll have*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Are you ready for the history exam?"
      },
      {
       "who": 0,
       "t": "Not really. I think it ___ really hard.",
       "opts": [
        {
         "t": "will be",
         "ok": true,
         "why": "Мнение о будущем: *I think it will be hard*."
        },
        {
         "t": "be",
         "why": "Без will так не говорят: *will be*."
        },
        {
         "t": "will is",
         "why": "После will — начальная форма *be*: will be."
        }
       ]
      },
      {
       "who": 1,
       "t": "Don't worry. I'm sure ___ fine. You always do well.",
       "opts": [
        {
         "t": "you'll do",
         "ok": true,
         "why": "Уверенное предсказание: *I'm sure you'll do fine*."
        },
        {
         "t": "you do",
         "why": "*you do* — о том, что бывает обычно. О будущем — *you'll do*."
        },
        {
         "t": "you'll doing",
         "why": "После 'll -ing не ставят: *you'll do*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh no, you've spilt your juice! ___ get you a napkin.",
       "opts": [
        {
         "t": "I'll",
         "ok": true,
         "why": "Элла решает прямо сейчас: *I'll get you a napkin*."
        },
        {
         "t": "I",
         "why": "*I get* — о том, что бывает обычно. Решение сейчас — *I'll get*."
        },
        {
         "t": "I'm",
         "why": "*I'm get* — так не говорят. Решение сейчас — *I'll get*."
        }
       ]
      }
     ],
     "why": "I'll have, I'll get — решения в момент речи; I think it will be, I'm sure you'll do — предсказания.",
     "retry": {
      "names": [
       "Nick",
       "Amy"
      ],
      "scene": "Ник и Эми ищут летнюю работу.",
      "lines": [
       {
        "who": 1,
        "t": "Look! The café on Green Street needs a waiter for the summer."
       },
       {
        "who": 0,
        "t": "Really? ___ them right now!",
        "opts": [
         {
          "t": "I'll call",
          "ok": true,
          "why": "Ник решает прямо сейчас: *I'll call them*."
         },
         {
          "t": "I call",
          "why": "*I call* — о том, что бывает обычно. Решение сейчас — *I'll call*."
         },
         {
          "t": "I called",
          "why": "*I called* — о прошлом. Ник решает сейчас: *I'll call*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Good idea. I think they ___ you at the interview. You're really friendly.",
        "opts": [
         {
          "t": "will like",
          "ok": true,
          "why": "Мнение о будущем: *I think they will like you*."
         },
         {
          "t": "liked",
          "why": "*liked* — о прошлом, а собеседование впереди: *will like*."
         },
         {
          "t": "will likes",
          "why": "После will -s не ставят: *will like*."
         }
        ]
       },
       {
        "who": 0,
        "t": "I hope so! But I haven't got a CV."
       },
       {
        "who": 1,
        "t": "No problem. ___ you write one.",
        "opts": [
         {
          "t": "I'll help",
          "ok": true,
          "why": "Эми решает прямо сейчас: *I'll help you*."
         },
         {
          "t": "I help",
          "why": "*I help* — о том, что бывает обычно. Решение сейчас — *I'll help*."
         },
         {
          "t": "I'll helping",
          "why": "После 'll -ing не ставят: *I'll help*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Thanks! The interview ___ probably be on Friday.",
        "opts": [
         {
          "t": "will",
          "ok": true,
          "why": "Догадка о будущем: *will probably be*."
         },
         {
          "t": "is",
          "why": "*is probably be* — так не говорят. Нужно *will probably be*."
         },
         {
          "t": "does",
          "why": "*does* здесь не нужен. Догадка о будущем — *will probably be*."
         }
        ]
       }
      ],
      "why": "I'll call, I'll help — решения в момент речи; I think they will like, will probably be — предсказания."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Реши прямо сейчас",
   "say": "Подбери к каждой ситуации подходящую реакцию.",
   "hint": "Что-то случилось — и ты сразу решаешь, что сделаешь: *I'll* + V.",
   "items": [
    {
     "pairs": [
      {
       "l": "It's really hot in the classroom.",
       "r": "I'll open the window.",
       "why": "Жарко — сразу решаешь открыть окно: *I'll open*."
      },
      {
       "l": "I don't understand this maths problem.",
       "r": "I'll explain it to you.",
       "why": "Друг не понимает — сразу решаешь помочь: *I'll explain*."
      },
      {
       "l": "The bin is full.",
       "r": "I'll take it out.",
       "why": "Ведро полное — решаешь вынести: *I'll take it out*."
      },
      {
       "l": "Somebody's knocking at the door.",
       "r": "I'll see who it is.",
       "why": "Стучат — решаешь посмотреть: *I'll see*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I'm so thirsty!",
        "r": "I'll get you some water.",
        "why": "Друг хочет пить — сразу решаешь: *I'll get*."
       },
       {
        "l": "I've forgotten my dictionary.",
        "r": "I'll share mine with you.",
        "why": "Друг забыл словарь — решаешь поделиться: *I'll share*."
       },
       {
        "l": "The board is dirty.",
        "r": "I'll clean it.",
        "why": "Доска грязная — решаешь вытереть: *I'll clean*."
       },
       {
        "l": "The phone is ringing.",
        "r": "I'll answer it.",
        "why": "Звонит телефон — решаешь ответить: *I'll answer*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши",
   "say": "Сделай так, как сказано в задании.",
   "hint": "probably — между will и глаголом. Решение в момент речи — *I'll* + V.",
   "items": [
    {
     "src": "The exam will be easy. (probably)",
     "task": "Вставь *probably* на правильное место.",
     "answers": [
      "The exam will probably be easy.",
      "The exam'll probably be easy.",
      "The exam probably will be easy."
     ],
     "why": "*probably* ставят между will и глаголом: will probably be.",
     "wrong": [
      {
       "a": [
        "The exam will be probably easy."
       ],
       "why": "*probably* — между will и глаголом: will *probably* be."
      },
      {
       "a": [
        "The exam probably be easy.",
        "The exam is probably easy."
       ],
       "why": "Без will это не о будущем. Нужно *will probably be*."
      }
     ],
     "other": "Схема: The exam will probably be easy.",
     "retry": {
      "src": "Our team will win the match. (probably)",
      "task": "Вставь *probably* на правильное место.",
      "answers": [
       "Our team will probably win the match.",
       "Our team probably will win the match."
      ],
      "why": "*probably* ставят между will и глаголом: will probably win.",
      "wrong": [
       {
        "a": [
         "Our team will win probably the match."
        ],
        "why": "*probably* — между will и глаголом: will *probably* win."
       },
       {
        "a": [
         "Our team probably wins the match.",
         "Our team probably win the match."
        ],
        "why": "Без will это не о будущем. Нужно *will probably win*."
       }
      ],
      "other": "Схема: Our team will probably win the match."
     }
    },
    {
     "src": "Waiter: What would you like? (Ты решаешь прямо сейчас: the chicken soup.)",
     "task": "Ответь с *I'll have…*",
     "answers": [
      "I'll have the chicken soup.",
      "I will have the chicken soup.",
      "I'll have the chicken soup, please.",
      "I will have the chicken soup, please."
     ],
     "why": "Решение в момент речи: *I'll have* the chicken soup.",
     "wrong": [
      {
       "a": [
        "I have the chicken soup.",
        "I have the chicken soup, please."
       ],
       "why": "*I have* — о том, что бывает обычно. Решаешь сейчас — *I'll have*."
      },
      {
       "a": [
        "I'll to have the chicken soup.",
        "I'll having the chicken soup."
       ],
       "why": "После 'll — глагол в начальной форме: *I'll have*."
      }
     ],
     "other": "Схема: I'll have the chicken soup.",
     "retry": {
      "src": "Shop assistant: Which T-shirt do you want? (Ты решаешь прямо сейчас: the blue one.)",
      "task": "Ответь с *I'll take…*",
      "answers": [
       "I'll take the blue one.",
       "I will take the blue one.",
       "I'll take the blue one, please.",
       "I will take the blue one, please."
      ],
      "why": "Решение в момент речи: *I'll take* the blue one.",
      "wrong": [
       {
        "a": [
         "I take the blue one.",
         "I take the blue one, please."
        ],
        "why": "*I take* — о том, что бывает обычно. Решаешь сейчас — *I'll take*."
       },
       {
        "a": [
         "I'll to take the blue one.",
         "I'll taking the blue one."
        ],
        "why": "После 'll — глагол в начальной форме: *I'll take*."
       }
      ],
      "other": "Схема: I'll take the blue one."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Предсказание — мнение или догадка о будущем. Решение в момент речи — реакция на то, что происходит прямо сейчас.",
   "items": [
    {
     "q": "Четыре фразы — предсказания, одна — решение в момент речи. Найди её.",
     "cards": [
      {
       "t": "I think it'll rain tomorrow.",
       "why": "Предсказание: *I think… it'll rain*."
      },
      {
       "t": "She'll probably win the prize.",
       "why": "Предсказание: *will probably win* — догадка."
      },
      {
       "t": "I'm sure you'll like the film.",
       "why": "Предсказание: *I'm sure you'll like*."
      },
      {
       "t": "Wait, I'll help you with that bag.",
       "ok": true,
       "why": "Это решение прямо сейчас: увидел тяжёлую сумку — *I'll help*. Остальные — предсказания."
      },
      {
       "t": "I expect the shop will be busy.",
       "why": "Предсказание: *I expect… will be*."
      }
     ],
     "why": "I think / I'm sure / I expect / probably + will — предсказания. I'll + V в ответ на ситуацию — решение в момент речи.",
     "retry": {
      "q": "Четыре фразы — предсказания, одна — решение в момент речи. Найди её.",
      "cards": [
       {
        "t": "I believe he'll be a great teacher.",
        "why": "Предсказание: *I believe he'll be*."
       },
       {
        "t": "Perhaps they'll move to London.",
        "why": "Предсказание: *Perhaps they'll move* — догадка."
       },
       {
        "t": "I imagine the test will be long.",
        "why": "Предсказание: *I imagine… will be*."
       },
       {
        "t": "Oh, it's raining! I'll take an umbrella.",
        "ok": true,
        "why": "Это решение прямо сейчас: пошёл дождь — *I'll take an umbrella*. Остальные — предсказания."
       },
       {
        "t": "You'll probably feel nervous at first.",
        "why": "Предсказание: *will probably feel* — догадка."
       }
      ],
      "why": "I believe / perhaps / I imagine / probably + will — предсказания. I'll + V в ответ на ситуацию — решение в момент речи."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "После will — начальная форма глагола. Решение в момент речи — *I'll*, а не просто I.",
   "items": [
    {
     "s": "I think the new school will is great.",
     "bad": 6,
     "fix": [
      "be"
     ],
     "why": "После will — начальная форма: will *be*.",
     "wrong": [
      {
       "a": [
        "are",
        "was"
       ],
       "why": "После will — только начальная форма *be*."
      }
     ],
     "pick": {
      "1": "*think* на месте: это мнение о будущем.",
      "5": "*will* на месте — ошибка в глаголе после него."
     },
     "retry": {
      "s": "I'm sure the teachers will likes you.",
      "bad": 5,
      "fix": [
       "like"
      ],
      "why": "После will -s не ставят: will *like*.",
      "wrong": [
       {
        "a": [
         "liking",
         "liked"
        ],
        "why": "После will — начальная форма: *like*."
       }
      ],
      "pick": {
       "1": "*sure* на месте: это уверенное предсказание.",
       "4": "*will* на месте — ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "It's cold. I close the window.",
     "bad": 2,
     "fix": [
      "I'll",
      "I will"
     ],
     "why": "Решение в момент речи: *I'll close* the window.",
     "wrong": [
      {
       "a": [
        "I'm"
       ],
       "why": "*I'm close* — так не говорят. Решение сейчас — *I'll*."
      }
     ],
     "pick": {
      "3": "*close* на месте — не хватает will перед ним: I'll close."
     },
     "retry": {
      "s": "The phone is ringing. I answer it.",
      "bad": 4,
      "fix": [
       "I'll",
       "I will"
      ],
      "why": "Решение в момент речи: *I'll answer* it.",
      "wrong": [
       {
        "a": [
         "I'm"
        ],
        "why": "*I'm answer* — так не говорят. Решение сейчас — *I'll*."
       }
      ],
      "pick": {
       "5": "*answer* на месте — не хватает will перед ним: I'll answer.",
       "2": "*is* на месте: телефон звонит сейчас."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "I think / I'm sure + кто + 'll + глагол. probably — между will и глаголом.",
   "items": [
    {
     "ru": "Я думаю, ты найдёшь хорошую работу.",
     "words": [
      "I",
      "think",
      "you'll",
      "find",
      "a",
      "good",
      "job"
     ],
     "extra": [
      "finds"
     ],
     "answer": "I think you'll find a good job.",
     "why": "Мнение о будущем: *I think you'll find…*",
     "extraWhy": {
      "finds": "После 'll -s не ставят: you'll *find*."
     },
     "wrong": [
      {
       "a": "You'll find I think a good job.",
       "why": "Начни с мнения: *I think you'll find…*"
      }
     ],
     "other": "Начни с I think you'll…",
     "retry": {
      "ru": "Я уверен, что ей понравится новая школа.",
      "words": [
       "I'm",
       "sure",
       "she'll",
       "like",
       "her",
       "new",
       "school"
      ],
      "extra": [
       "likes"
      ],
      "answer": "I'm sure she'll like her new school.",
      "why": "Уверенное предсказание: *I'm sure she'll like…*",
      "extraWhy": {
       "likes": "После 'll -s не ставят: she'll *like*."
      },
      "wrong": [
       {
        "a": "She'll like I'm sure her new school.",
        "why": "Начни с мнения: *I'm sure she'll like…*"
       }
      ],
      "other": "Начни с I'm sure she'll…"
     }
    },
    {
     "ru": "Они, наверное, опоздают.",
     "words": [
      "they'll",
      "probably",
      "be",
      "late"
     ],
     "extra": [
      "are"
     ],
     "answer": "They'll probably be late.",
     "why": "Догадка: *probably* между 'll и глаголом — They'll probably be late.",
     "extraWhy": {
      "are": "После 'll — начальная форма *be*, are не нужен."
     },
     "wrong": [
      {
       "a": "They'll be probably late.",
       "why": "*probably* — между will и глаголом: They'll *probably be*."
      }
     ],
     "other": "Схема: They'll probably be late.",
     "retry": {
      "ru": "Наш учитель, наверное, проверит тесты завтра.",
      "words": [
       "our",
       "teacher",
       "will",
       "probably",
       "mark",
       "the",
       "tests",
       "tomorrow"
      ],
      "extra": [
       "marks"
      ],
      "answer": "Our teacher will probably mark the tests tomorrow.",
      "alt": [
       "Tomorrow our teacher will probably mark the tests.",
       "Our teacher probably will mark the tests tomorrow."
      ],
      "why": "Догадка: *will probably mark* — probably между will и глаголом.",
      "extraWhy": {
       "marks": "После will -s не ставят: will *mark*."
      },
      "wrong": [
       {
        "a": "Our teacher will mark probably the tests tomorrow.",
        "why": "*probably* — между will и глаголом: will *probably mark*."
       }
      ],
      "other": "Схема: Our teacher will probably mark the tests tomorrow."
     }
    }
   ]
  }
 ]
};
