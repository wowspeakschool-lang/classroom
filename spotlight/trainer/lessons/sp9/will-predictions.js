/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-will-predictions",
 "grade": 9,
 "group": "10+",
 "module": "Module 4 · Technology",
 "topic": "Future Simple (will)",
 "title": "Will: предсказания и решения на ходу",
 "video": "10+/10+/Future tenses + school and jobs/11.09 Future tenses + school and jobs.mp4",
 "memo": {
  "rule": "*will* + глагол — когда мы *предсказываем* (думаем, что так будет) или *решаем прямо сейчас*, в момент разговора.",
  "table": {
   "head": [
    "",
    "Когда",
    "Пример"
   ],
   "rows": [
    [
     "Предсказание",
     "мне кажется,\nтак будет",
     "I think robots {b:will do} our homework.\nДумаю, роботы будут делать за нас домашку."
    ],
    [
     "Решение\nсейчас",
     "решил только что,\nвидя ситуацию",
     "It's dark. I{b:'ll turn} on the light.\nТемно. Включу свет."
    ]
   ]
  },
  "tables": [
   {
    "title": "Форма — одна для всех",
    "head": [
     "",
     "Форма",
     "Пример"
    ],
    "rows": [
     [
      "{g:+}",
      "{b:will} / {b:'ll} + V",
      "It {b:will work}.\nОн будет работать."
     ],
     [
      "{r:−}",
      "{r:won't} + V",
      "It {r:won't work}.\nОн не заработает."
     ]
    ]
   },
   {
    "title": "Слова-подсказки для предсказаний",
    "head": [
     "Слово",
     "Где стоит",
     "Пример"
    ],
    "rows": [
     [
      "{p:I think, I hope,}\n{p:I'm sure, I expect,}\n{p:I'm afraid}",
      "в начале",
      "{p:I'm sure} you'll like it.\nУверен, тебе понравится."
     ],
     [
      "{p:maybe, perhaps}",
      "в начале",
      "{p:Maybe} he'll call.\nМожет, он позвонит."
     ],
     [
      "{p:probably}",
      "*после* will,\n*перед* won't",
      "It'll {p:probably} rain.\nНаверное, будет дождь.\nIt {p:probably} won't rain.\nНаверное, дождя не будет."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Robots will to do our housework.",
    "good": "Robots will do our housework.",
    "why": "После *will* — глагол без *to*."
   },
   {
    "bad": "This app will helps you.",
    "good": "This app will help you.",
    "why": "После *will* — глагол без *-s*, даже с he / she / it."
   },
   {
    "bad": "Someone's at the door. I open it.",
    "good": "Someone's at the door. I'll open it.",
    "why": "Решил прямо сейчас — нужно *will*: *I'll open*."
   }
  ],
  "remember": "*will* — одно и то же для всех (I, he, they). После него — глагол в начальной форме: will {b:go}, will {b:work}, won't {b:need}.",
  "note": "Отрицание чаще ставят в начало: *I don't think* it'll rain (а не I think it won't rain). Сигналы будущего: tomorrow, next week, soon, in ten years, one day.",
  "examples": [
   {
    "en": "I'm sure robots will do a lot of our jobs in the future.",
    "ru": "Я уверен, что в будущем роботы будут выполнять много нашей работы."
   },
   {
    "en": "Maybe we'll all have flying cars one day.",
    "ru": "Может быть, когда-нибудь у нас у всех будут летающие машины."
   },
   {
    "en": "The new tablet probably won't be cheap.",
    "ru": "Новый планшет, наверное, будет недешёвым."
   },
   {
    "en": "— The printer isn't working. — Don't worry, I'll fix it.",
    "ru": "— Принтер не работает. — Не волнуйся, я его починю."
   },
   {
    "en": "The room is so stuffy. I'll open the window.",
    "ru": "В комнате так душно. Открою окно."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Предсказание или решение прямо сейчас — *will* + глагол без to, без -s, без -ing. *I don't think* уже содержит «не».",
   "items": [
    {
     "q": "I'm sure that in twenty years cars ___ themselves.",
     "opts": [
      {
       "t": "will drive",
       "why": "Предсказание с *I'm sure* — *will* + глагол: *will drive*.",
       "ok": true
      },
      {
       "t": "will drives",
       "why": "После *will* глагол без *-s*: *will drive*."
      },
      {
       "t": "drive",
       "why": "*cars drive* — так говорят о том, что бывает обычно. «Через двадцать лет» — предсказание: *will drive*."
      }
     ],
     "retry": {
      "q": "Maybe one day robots ___ our homework for us.",
      "opts": [
       {
        "t": "will do",
        "why": "Предсказание с *maybe* — *will* + глагол: *will do*.",
        "ok": true
       },
       {
        "t": "will to do",
        "why": "После *will* частица *to* не нужна: *will do*."
       },
       {
        "t": "do",
        "why": "*robots do* — о том, что бывает обычно. «Когда-нибудь» — предсказание: *will do*."
       }
      ]
     }
    },
    {
     "q": "— Your phone is on the floor! — Oh, thanks. I ___ it up.",
     "opts": [
      {
       "t": "will pick",
       "why": "Человек решает прямо сейчас, увидев телефон: *will pick it up*.",
       "ok": true
      },
      {
       "t": "pick",
       "why": "*I pick* — так говорят о привычке. Решение в момент разговора — *will pick*."
      },
      {
       "t": "will picking",
       "why": "После *will* — начальная форма без *-ing*: *will pick*."
      }
     ],
     "retry": {
      "q": "— The printer isn't working. — Don't worry, I ___ it for you.",
      "opts": [
       {
        "t": "will fix",
        "why": "Решение прямо сейчас, в момент разговора: *will fix*.",
        "ok": true
       },
       {
        "t": "fix",
        "why": "*I fix* — так говорят о привычке. Решение в момент разговора — *will fix*."
       },
       {
        "t": "will fixing",
        "why": "После *will* — начальная форма без *-ing*: *will fix*."
       }
      ]
     }
    },
    {
     "q": "I don't think the new games console ___ cheap.",
     "opts": [
      {
       "t": "will be",
       "why": "*I don't think* + *will be*: «не думаю, что будет дешёвой».",
       "ok": true
      },
      {
       "t": "won't be",
       "why": "«Не» уже есть в *I don't think*. Второе отрицание не нужно: *will be*."
      },
      {
       "t": "will is",
       "why": "После *will* — начальная форма: *be*, а не *is*."
      }
     ],
     "retry": {
      "q": "I don't think people ___ reading paper books.",
      "opts": [
       {
        "t": "will stop",
        "why": "*I don't think* + *will stop*: «не думаю, что люди перестанут читать».",
        "ok": true
       },
       {
        "t": "won't stop",
        "why": "«Не» уже есть в *I don't think*. Второе отрицание меняет смысл: *will stop*."
       },
       {
        "t": "will stops",
        "why": "После *will* глагол без *-s*: *will stop*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Предсказание или решение?",
   "say": "Разложи предложения по столбикам: что здесь значит will?",
   "hint": "Предсказание — «мне кажется, так будет». Решение — человек увидел ситуацию и тут же решил, что сделает.",
   "items": [
    {
     "cols": [
      "Предсказание",
      "Решение прямо сейчас"
     ],
     "why": "Предсказание — мнение о будущем (think, sure, maybe, probably, hope). Решение — человек видит ситуацию и тут же решает что-то сделать.",
     "cards": [
      {
       "t": "I think computers will be even faster in ten years.",
       "c": 0,
       "why": "*I think* — мнение о будущем: предсказание."
      },
      {
       "t": "It's getting dark. I'll turn on the light.",
       "c": 1,
       "why": "Увидел, что темнеет, и тут же решил: включу свет."
      },
      {
       "t": "Maybe we'll live on Mars one day.",
       "c": 0,
       "why": "*Maybe* — «может быть»: предсказание."
      },
      {
       "t": "This password is too easy. I'll change it now.",
       "c": 1,
       "why": "Понял, что пароль слабый, и решил сменить прямо сейчас."
      },
      {
       "t": "I'm sure you'll pass your IT exam.",
       "c": 0,
       "why": "*I'm sure* — уверенность в будущем: предсказание."
      },
      {
       "t": "You're cold? I'll close the window.",
       "c": 1,
       "why": "Узнал, что другу холодно, и тут же решил закрыть окно."
      }
     ],
     "retry": {
      "cols": [
       "Предсказание",
       "Решение прямо сейчас"
      ],
      "why": "Предсказание — мнение о будущем (think, sure, maybe, probably, hope). Решение — человек видит ситуацию и тут же решает что-то сделать.",
      "cards": [
       {
        "t": "Phones will probably get thinner and lighter.",
        "c": 0,
        "why": "*probably* — «наверное»: предсказание."
       },
       {
        "t": "The battery's low. I'll charge it.",
        "c": 1,
        "why": "Увидел, что батарея садится, и решил зарядить."
       },
       {
        "t": "I expect the new laptop will cost a lot.",
        "c": 0,
        "why": "*I expect* — «я думаю, ожидаю»: предсказание."
       },
       {
        "t": "Somebody's at the door. I'll get it!",
        "c": 1,
        "why": "Позвонили в дверь — тут же решил открыть."
       },
       {
        "t": "I hope it won't rain at the weekend.",
        "c": 0,
        "why": "*I hope* — надежда на будущее: предсказание."
       },
       {
        "t": "You can't open this file? I'll help you.",
        "c": 1,
        "why": "Узнал о проблеме и тут же решил помочь."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши will + глагол",
   "say": "Поставь глагол из скобок с will. Если в скобках есть not — сделай отрицание.",
   "hint": "*will* / *won't* + глагол в начальной форме: will work, won't need. После will не бывает to, -s, -ing.",
   "items": [
    {
     "q": "Don't worry about the test. I'm sure you ___ (do) well.",
     "answers": [
      "will do",
      "'ll do"
     ],
     "why": "Предсказание с *I'm sure*: *you will do well* — «ты справишься».",
     "wrong": [
      {
       "a": [
        "will does"
       ],
       "why": "После *will* глагол без *-s*: *will do*."
      },
      {
       "a": [
        "do"
       ],
       "why": "*you do* — так говорят о том, что бывает обычно. Тест впереди — предсказание: *will do*."
      },
      {
       "a": [
        "will to do"
       ],
       "why": "После *will* частица *to* не нужна: *will do*."
      }
     ],
     "other": "Нужно *will* + глагол в начальной форме.",
     "retry": {
      "q": "Ask Ben tomorrow. I'm sure he ___ (help) you.",
      "answers": [
       "will help",
       "'ll help"
      ],
      "why": "Предсказание с *I'm sure*: *he will help you* — «он тебе поможет».",
      "wrong": [
       {
        "a": [
         "will helps"
        ],
        "why": "После *will* глагол без *-s*, даже с he: *will help*."
       },
       {
        "a": [
         "helps"
        ],
        "why": "*he helps* — так говорят о привычке. Речь про завтра — предсказание: *will help*."
       },
       {
        "a": [
         "will to help"
        ],
        "why": "После *will* частица *to* не нужна: *will help*."
       }
      ],
      "other": "Нужно *will* + глагол в начальной форме."
     }
    },
    {
     "q": "This old tablet is very slow. It probably ___ (not / run) the new game.",
     "answers": [
      "won't run",
      "will not run"
     ],
     "why": "Предположение с отрицанием: *probably won't run* — «наверное, не потянет». *probably* стоит перед won't.",
     "wrong": [
      {
       "a": [
        "won't runs",
        "will not runs"
       ],
       "why": "После *won't* глагол без *-s*: *won't run*."
      },
      {
       "a": [
        "doesn't run",
        "does not run"
       ],
       "why": "*doesn't run* — о том, что есть сейчас. Игру ещё не запускали — это предположение о будущем: *won't run*."
      },
      {
       "a": [
        "will run"
       ],
       "why": "В скобках есть *not* — нужно отрицание: *won't run*."
      }
     ],
     "other": "Нужно отрицание: *won't* + глагол в начальной форме.",
     "retry": {
      "q": "Don't wait for me. I probably ___ (not / finish) my project before six.",
      "answers": [
       "won't finish",
       "will not finish"
      ],
      "why": "Предположение с отрицанием: *probably won't finish* — «наверное, не закончу».",
      "wrong": [
       {
        "a": [
         "won't finished",
         "will not finished"
        ],
        "why": "После *won't* — начальная форма: *finish*, без -ed."
       },
       {
        "a": [
         "don't finish",
         "do not finish"
        ],
        "why": "*don't finish* — о привычке. Это предположение о будущем: *won't finish*."
       },
       {
        "a": [
         "will finish"
        ],
        "why": "В скобках есть *not* — нужно отрицание: *won't finish*."
       }
      ],
      "other": "Нужно отрицание: *won't* + глагол в начальной форме."
     }
    },
    {
     "q": "— We haven't got any batteries for the remote. — Really? I ___ (buy) some on my way home.",
     "answers": [
      "will buy",
      "'ll buy"
     ],
     "why": "*Really?* — человек только что узнал и тут же решает: *I'll buy some*.",
     "wrong": [
      {
       "a": [
        "buy"
       ],
       "why": "*I buy* — так говорят о привычке. Решение в момент разговора — *will buy*."
      },
      {
       "a": [
        "am going to buy",
        "'m going to buy"
       ],
       "why": "*be going to* — для плана, принятого заранее. А здесь человек решает прямо сейчас (*Really?*): *will buy*."
      },
      {
       "a": [
        "will buys"
       ],
       "why": "После *will* глагол без *-s*: *will buy*."
      }
     ],
     "other": "Решение прямо сейчас — *will* + глагол.",
     "retry": {
      "q": "— This box is too heavy for me. — Wait, I ___ (carry) it for you.",
      "answers": [
       "will carry",
       "'ll carry"
      ],
      "why": "Человек видит, что коробка тяжёлая, и тут же решает помочь: *I'll carry it*.",
      "wrong": [
       {
        "a": [
         "carry"
        ],
        "why": "*I carry* — так говорят о привычке. Решение в момент разговора — *will carry*."
       },
       {
        "a": [
         "am going to carry",
         "'m going to carry"
        ],
        "why": "*be going to* — для плана, принятого заранее. А здесь решение прямо сейчас: *will carry*."
       },
       {
        "a": [
         "will carries"
        ],
        "why": "После *will* глагол без *-s*: *will carry*."
       }
      ],
      "other": "Решение прямо сейчас — *will* + глагол."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Ноутбук сломался",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "Решение на ходу и предсказание — *will* + глагол без to. Отрицание — *won't*.",
   "items": [
    {
     "names": [
      "Kate",
      "Nick"
     ],
     "scene": "Ноутбук Кейт завис прямо перед сдачей проекта. Ник предлагает помощь.",
     "lines": [
      {
       "who": 0,
       "t": "Oh no! My laptop has just crashed, and I have to send my project tonight!"
      },
      {
       "who": 1,
       "t": "Don't panic. ___ at it.",
       "opts": [
        {
         "t": "I'll have a look",
         "why": "Ник решает помочь прямо сейчас: *I'll have a look*.",
         "ok": true
        },
        {
         "t": "I have a look",
         "why": "*I have a look* — так говорят о привычке. Решение в момент разговора — *I'll*."
        },
        {
         "t": "I'll to have a look",
         "why": "После *will* частица *to* не нужна: *I'll have a look*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Thanks. But what if you can't fix it? I ___ able to finish my project!",
       "opts": [
        {
         "t": "won't be",
         "why": "Предположение о будущем с отрицанием: *won't be able* — «не смогу».",
         "ok": true
        },
        {
         "t": "don't be",
         "why": "*I don't be* / *we don't be* — так не говорят. Речь о будущем: *won't be*."
        },
        {
         "t": "won't to be",
         "why": "После *won't* частица *to* не нужна: *won't be*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Then ___ you my laptop. I don't need it tonight.",
       "opts": [
        {
         "t": "I'll lend",
         "why": "Решение прямо сейчас: *I'll lend you my laptop*.",
         "ok": true
        },
        {
         "t": "I lend",
         "why": "*I lend* — о привычке. Ник решает в момент разговора: *I'll lend*."
        },
        {
         "t": "I'll lending",
         "why": "После *will* — начальная форма без *-ing*: *I'll lend*."
        }
       ]
      },
      {
       "who": 0,
       "t": "You're a star, Nick! I'm sure I ___ in time now.",
       "opts": [
        {
         "t": "will finish",
         "why": "Предсказание с *I'm sure*: *will finish*.",
         "ok": true
        },
        {
         "t": "will finishes",
         "why": "После *will* глагол без *-s*: *will finish*."
        },
        {
         "t": "finish",
         "why": "*I finish* — о привычке. «Успею» — предсказание: *will finish*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Of course you will!"
      }
     ],
     "why": "Решение на ходу (посмотрю, одолжу) и предсказание (не смогу, успею) — *will* + глагол без to; отрицание — *won't*.",
     "retry": {
      "names": [
       "Lucy",
       "Tom"
      ],
      "scene": "Том и Люси идут в кино, но заблудились. У Тома сел телефон.",
      "lines": [
       {
        "who": 1,
        "t": "I think we're lost. And my phone's battery is dead."
       },
       {
        "who": 0,
        "t": "No problem. ___ the map on my phone.",
        "opts": [
         {
          "t": "I'll check",
          "why": "Люси решает прямо сейчас: *I'll check the map*.",
          "ok": true
         },
         {
          "t": "I check",
          "why": "*I check* — о привычке. Решение в момент разговора — *I'll check*."
         },
         {
          "t": "I'll checking",
          "why": "После *will* — начальная форма без *-ing*: *I'll check*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Hurry up! I'm sure the film ___ without us.",
        "opts": [
         {
          "t": "will start",
          "why": "Предсказание с *I'm sure*: *will start*.",
          "ok": true
         },
         {
          "t": "will starts",
          "why": "После *will* глагол без *-s*: *will start*."
         },
         {
          "t": "will to start",
          "why": "После *will* частица *to* не нужна: *will start*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Relax. The cinema is just round the corner. We ___ late.",
        "opts": [
         {
          "t": "won't be",
          "why": "Предсказание с отрицанием: *won't be late* — «не опоздаем».",
          "ok": true
         },
         {
          "t": "don't be",
          "why": "*I don't be* / *we don't be* — так не говорят. Речь о будущем: *won't be*."
         },
         {
          "t": "won't are",
          "why": "После *won't* — начальная форма: *be*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Great! Then ___ the popcorn — my treat!",
        "opts": [
         {
          "t": "I'll buy",
          "why": "Решение прямо сейчас: *I'll buy the popcorn*.",
          "ok": true
         },
         {
          "t": "I buy",
          "why": "*I buy* — о привычке. Решение в момент разговора — *I'll buy*."
         },
         {
          "t": "I'll to buy",
          "why": "После *will* частица *to* не нужна: *I'll buy*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Deal!"
       }
      ],
      "why": "Решение на ходу (посмотрю, куплю) и предсказание (начнётся, не опоздаем) — *will* + глагол без to; отрицание — *won't*."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши предложение",
   "say": "Перепиши предложение целиком так, как сказано в задании.",
   "hint": "*probably* — после will, но перед won't. *I don't think* … *will*: «не» переходит в начало.",
   "items": [
    {
     "src": "Robots will replace teachers.",
     "task": "Вставь probably.",
     "answers": [
      "Robots will probably replace teachers.",
      "Robots probably will replace teachers."
     ],
     "why": "*probably* ставим после *will*, перед глаголом: *will probably replace*.",
     "wrong": [
      {
       "a": [
        "Robots will replace probably teachers."
       ],
       "why": "*probably* не ставим после глагола. Его место — сразу после *will*: *will probably replace*."
      }
     ],
     "other": "Поставь probably сразу после will.",
     "retry": {
      "src": "Our school will buy new computers next year.",
      "task": "Вставь probably.",
      "answers": [
       "Our school will probably buy new computers next year.",
       "Our school probably will buy new computers next year."
      ],
      "why": "*probably* ставим после *will*, перед глаголом: *will probably buy*.",
      "wrong": [
       {
        "a": [
         "Our school will buy probably new computers next year."
        ],
        "why": "*probably* не ставим после глагола. Его место — сразу после *will*: *will probably buy*."
       }
      ],
      "other": "Поставь probably сразу после will."
     }
    },
    {
     "src": "Robots won't replace teachers.",
     "task": "Вставь probably.",
     "answers": [
      "Robots probably won't replace teachers.",
      "Robots probably will not replace teachers."
     ],
     "why": "С отрицанием *probably* стоит *перед* won't: *probably won't replace*.",
     "wrong": [
      {
       "a": [
        "Robots won't probably replace teachers."
       ],
       "why": "С *won't* наречие *probably* ставим перед ним: *probably won't*."
      }
     ],
     "other": "Поставь probably перед won't.",
     "retry": {
      "src": "The new phone won't be cheap.",
      "task": "Вставь probably.",
      "answers": [
       "The new phone probably won't be cheap.",
       "The new phone probably will not be cheap."
      ],
      "why": "С отрицанием *probably* стоит *перед* won't: *probably won't be*.",
      "wrong": [
       {
        "a": [
         "The new phone won't probably be cheap."
        ],
        "why": "С *won't* наречие *probably* ставим перед ним: *probably won't*."
       }
      ],
      "other": "Поставь probably перед won't."
     }
    },
    {
     "src": "I think it will snow tomorrow.",
     "task": "Скажи наоборот, начни с I don't think.",
     "answers": [
      "I don't think it will snow tomorrow.",
      "I don't think it'll snow tomorrow.",
      "I do not think it will snow tomorrow."
     ],
     "why": "«Не» уходит в начало: *I don't think it will snow* — «не думаю, что пойдёт снег».",
     "wrong": [
      {
       "a": [
        "I don't think it won't snow tomorrow.",
        "I don't think it will not snow tomorrow."
       ],
       "why": "Двойное отрицание: получается «не думаю, что снега не будет». «Не» нужно одно — в *I don't think*: *it will snow*."
      }
     ],
     "other": "Начни с I don't think, а дальше — it will snow tomorrow.",
     "retry": {
      "src": "I think the shops will be open on Sunday.",
      "task": "Скажи наоборот, начни с I don't think.",
      "answers": [
       "I don't think the shops will be open on Sunday.",
       "I do not think the shops will be open on Sunday."
      ],
      "why": "«Не» уходит в начало: *I don't think the shops will be open* — «не думаю, что магазины будут открыты».",
      "wrong": [
       {
        "a": [
         "I don't think the shops won't be open on Sunday.",
         "I don't think the shops will not be open on Sunday."
        ],
        "why": "Двойное отрицание: «не думаю, что магазины не будут открыты». «Не» нужно одно — в *I don't think*."
       }
      ],
      "other": "Начни с I don't think, а дальше — the shops will be open on Sunday."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Предсказание — мнение о будущем. Решение — человек видит ситуацию и тут же решает, что сделает.",
   "items": [
    {
     "q": "Где не предсказание, а решение прямо сейчас?",
     "cards": [
      {
       "t": "Oh, the printer's broken? I'll fix it.",
       "why": "Человек узнал о поломке и тут же решил починить — это решение. Поэтому лишнее.",
       "ok": true
      },
      {
       "t": "I'm sure you'll love this game.",
       "why": "*I'm sure* — уверенность в будущем: предсказание."
      },
      {
       "t": "Maybe phones will be smaller in the future.",
       "why": "*Maybe* — «может быть»: предсказание."
      },
      {
       "t": "I expect the new model will be expensive.",
       "why": "*I expect* — «думаю, ожидаю»: предсказание."
      },
      {
       "t": "Robots will probably cook our meals.",
       "why": "*probably* — «наверное»: предсказание."
      }
     ],
     "why": "Четыре предложения — мнения о будущем. Лишнее — решение, принятое прямо в момент разговора.",
     "retry": {
      "q": "Где не предсказание, а решение прямо сейчас?",
      "cards": [
       {
        "t": "The music is too loud. I'll turn it down.",
        "why": "Человек заметил, что громко, и тут же решил сделать тише — это решение. Поэтому лишнее.",
        "ok": true
       },
       {
        "t": "I expect it'll be sunny tomorrow.",
        "why": "*I expect* — «думаю, ожидаю»: предсказание."
       },
       {
        "t": "Perhaps robots will drive buses one day.",
        "why": "*Perhaps* — «возможно»: предсказание."
       },
       {
        "t": "I'm afraid the bus will be late.",
        "why": "*I'm afraid* — «боюсь, что…»: предсказание."
       },
       {
        "t": "I hope you'll come to my party.",
        "why": "*I hope* — надежда на будущее: предсказание."
       }
      ],
      "why": "Четыре предложения — мнения о будущем. Лишнее — решение, принятое прямо в момент разговора."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Слова-подсказки",
   "hint": "Предсказание часто начинается со слов мнения: думаю, надеюсь, уверен, может быть, наверное, боюсь.",
   "items": [
    {
     "task": "Нажми на все слова, которые показывают, что это мнение о будущем (думаю, уверен, может быть, наверное).",
     "why": "Слова-подсказки предсказания: *think, maybe, sure, probably*.",
     "text": "I think robots will do most jobs in the future. Maybe people will work only three days a week. My dad is sure we'll have flying cars, and he'll probably buy one!",
     "ok": [
      1,
      10,
      22,
      29
     ],
     "notes": {
      "3": "*will* — сама форма будущего. Нажимать нужно на слова, которые показывают мнение: think, maybe, sure, probably."
     },
     "retry": {
      "task": "Нажми на все слова, которые показывают, что это мнение о будущем (надеюсь, думаю, возможно, боюсь).",
      "why": "Слова-подсказки предсказания: *hope, expect, perhaps, afraid* (I'm afraid — «боюсь, что»).",
      "text": "I hope the new phone won't be too expensive. I expect it'll have a great camera. Perhaps I'll buy it, but I'm afraid Mum will say no.",
      "ok": [
       1,
       10,
       16,
       22
      ],
      "notes": {
       "5": "*won't* — сама форма будущего (отрицание). Нажимать нужно на слова, которые показывают мнение: hope, expect, perhaps, afraid."
      }
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "После will — глагол в начальной форме. Решение прямо сейчас без will не обходится.",
   "items": [
    {
     "s": "My brother will probably buys a new tablet.",
     "bad": 4,
     "pick": {
      "3": "*probably* стоит верно — после will. Ошибка в глаголе после него."
     },
     "fix": [
      "buy"
     ],
     "why": "После *will* (и *will probably*) — глагол без *-s*: *will probably buy*.",
     "wrong": [
      {
       "a": [
        "bought"
       ],
       "why": "После *will* — начальная форма: *buy*."
      }
     ],
     "retry": {
      "s": "I'm sure this app will helps you with English.",
      "bad": 5,
      "pick": {
       "4": "*will* на месте. Ошибка в глаголе после него."
      },
      "fix": [
       "help"
      ],
      "why": "После *will* — глагол без *-s*: *will help*.",
      "wrong": [
       {
        "a": [
         "helped"
        ],
        "why": "После *will* — начальная форма: *help*."
       }
      ]
     }
    },
    {
     "s": "You look tired. I make you a cup of tea.",
     "bad": 3,
     "pick": {
      "4": "*make* — верный глагол. Не хватает *will* перед ним: *I'll make*."
     },
     "fix": [
      "I'll",
      "I will"
     ],
     "why": "Человек видит, что друг устал, и тут же решает: *I'll make you a cup of tea*.",
     "wrong": [
      {
       "a": [
        "I'm"
       ],
       "why": "*I'm make* — так нельзя. Решение прямо сейчас — *I'll make*."
      }
     ],
     "retry": {
      "s": "The phone is ringing. I answer it!",
      "bad": 4,
      "pick": {
       "5": "*answer* — верный глагол. Не хватает *will* перед ним: *I'll answer*."
      },
      "fix": [
       "I'll",
       "I will"
      ],
      "why": "Звонит телефон — человек тут же решает ответить: *I'll answer it!*",
      "wrong": [
       {
        "a": [
         "I'm"
        ],
        "why": "*I'm answer* — так нельзя. Решение прямо сейчас — *I'll answer*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "will + глагол без to — для всех лиц. probably — после will, перед won't. Предсказание — мнение, решение — «прямо сейчас».",
   "items": [
    {
     "q": "Верно ли утверждение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "will одинаковый для всех, после него — начальная форма глагола. probably — после will, но перед won't.",
     "rows": [
      {
       "s": "После will глагол стоит в начальной форме без to: *will go*.",
       "ok": true,
       "why": "Да: *will go*, *will work*, без to.",
       "brief": "will + V."
      },
      {
       "s": "С he / she / it говорим *wills*: *She wills help*.",
       "ok": false,
       "why": "will никогда не меняется: *She will help*.",
       "brief": "will — без -s."
      },
      {
       "s": "Фраза «The bag looks heavy. I'll help you.» — это решение, принятое прямо сейчас.",
       "ok": true,
       "why": "Да: человек увидел тяжёлую сумку и тут же решил помочь.",
       "brief": "Решение на ходу."
      },
      {
       "s": "*probably* ставим после won't: *It won't probably work.*",
       "ok": false,
       "why": "С won't наоборот — перед ним: *It probably won't work*.",
       "brief": "probably won't."
      },
      {
       "s": "*I don't think he'll come* — так говорят чаще, чем *I think he won't come*.",
       "ok": true,
       "why": "Да, «не» обычно ставят в начало: *I don't think…*",
       "brief": "I don't think … will."
      }
     ],
     "retry": {
      "q": "Верно ли утверждение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "will одинаковый для всех, после него — начальная форма глагола. probably — после will, но перед won't.",
      "rows": [
       {
        "s": "*will* одинаковый для всех: I will, she will, they will.",
        "ok": true,
        "why": "Да, will не меняется.",
        "brief": "Один will для всех."
       },
       {
        "s": "Фраза «I'm sure you'll love it» — это решение прямо сейчас.",
        "ok": false,
        "why": "*I'm sure* — уверенность в будущем: это предсказание.",
        "brief": "Это предсказание."
       },
       {
        "s": "После will можно поставить to: *will to work*.",
        "ok": false,
        "why": "После will — глагол без to: *will work*.",
        "brief": "will + V без to."
       },
       {
        "s": "*probably* стоит после will: *It will probably rain.*",
        "ok": true,
        "why": "Да: *will probably rain*.",
        "brief": "will probably."
       },
       {
        "s": "Фраза «— I'm cold. — I'll close the window.» — это предсказание.",
        "ok": false,
        "why": "Человек узнал, что другу холодно, и тут же решил закрыть окно — это решение.",
        "brief": "Это решение."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "«Не» стоит в *I don't think*, дальше — обычный порядок: кто + will + глагол.",
   "items": [
    {
     "ru": "Не думаю, что магазин завтра будет открыт.",
     "words": [
      "I",
      "don't",
      "think",
      "the",
      "shop",
      "will",
      "be",
      "open",
      "tomorrow"
     ],
     "answer": "I don't think the shop will be open tomorrow.",
     "extra": [
      "won't"
     ],
     "extraWhy": {
      "won't": "«Не» уже есть в *I don't think*. Второе отрицание не нужно: *will be*."
     },
     "why": "*I don't think* + кто (*the shop*) + *will be*.",
     "wrong": [
      {
       "a": "I don't think will the shop be open tomorrow.",
       "why": "Это не вопрос: сначала кто (*the shop*), потом *will*."
      }
     ],
     "retry": {
      "ru": "Не думаю, что поезд опоздает.",
      "words": [
       "I",
       "don't",
       "think",
       "the",
       "train",
       "will",
       "be",
       "late"
      ],
      "answer": "I don't think the train will be late.",
      "extra": [
       "won't"
      ],
      "extraWhy": {
       "won't": "«Не» уже есть в *I don't think*. Второе отрицание не нужно: *will be*."
      },
      "why": "*I don't think* + кто (*the train*) + *will be late*.",
      "wrong": [
       {
        "a": "I don't think will the train be late.",
        "why": "Это не вопрос: сначала кто (*the train*), потом *will*."
       }
      ]
     }
    }
   ]
  }
 ]
};
