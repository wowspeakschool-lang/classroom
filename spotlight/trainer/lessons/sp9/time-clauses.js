/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-time-clauses",
 "grade": 9,
 "group": "10+",
 "module": "Module 4 · Technology",
 "topic": "Time clauses",
 "title": "Time clauses: when I get home, after I've finished",
 "video": "10+/Time clauses about future.mp4",
 "memo": {
  "rule": "После *when, before, after, until, as soon as, while, once, by the time* о будущем говорим *настоящим временем*: when I {g:get} home — когда я приду домой. *will* после этих слов не ставим.",
  "table": {
   "head": [
    "Слово",
    "Пример"
   ],
   "rows": [
    [
     "{b:when}\nкогда",
     "I'll call you {b:when} I {g:get} home.\nПозвоню, когда приду домой."
    ],
    [
     "{b:as soon as}, {b:once}\nкак только",
     "{b:As soon as} the film {g:ends}, we'll go.\nКак только фильм закончится, пойдём."
    ],
    [
     "{b:before}\nперед тем как",
     "Turn off the PC {b:before} you {g:leave}.\nВыключи компьютер, перед тем как уйдёшь."
    ],
    [
     "{b:after}\nпосле того как",
     "{b:After} we {g:eat}, we'll play a game.\nПосле того как поедим, поиграем."
    ],
    [
     "{b:until}\nпока не",
     "Wait here {b:until} I {g:come} back.\nЖди здесь, пока я не вернусь."
    ],
    [
     "{b:while}\nпока",
     "I'll wash up {b:while} you {g:make} the tea.\nЯ помою посуду, пока ты заваришь чай."
    ],
    [
     "{b:by the time}\nк тому времени, как",
     "{b:By the time} we {g:get} there, the shop will be closed.\nК тому времени, как мы доберёмся, магазин закроется."
    ]
   ]
  },
  "tables": [
   {
    "title": "Present Simple или Present Perfect?",
    "head": [
     "",
     "Пример и смысл"
    ],
    "rows": [
     [
      "{g:Present}\n{g:Simple}",
      "When I {g:finish} my homework, I'll play.\nКогда закончу домашку, поиграю.\nОбычный вариант."
     ],
     [
      "{p:Present}\n{p:Perfect}",
      "When I {p:have finished} my homework, I'll play.\nКогда (уже) закончу домашку, поиграю.\nПодчёркиваем: *сначала* закончу, *потом* всё остальное."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I'll call you when I will get home.",
    "good": "I'll call you when I get home.",
    "why": "После *when* — без will."
   },
   {
    "bad": "As soon as he will arrive, we'll start.",
    "good": "As soon as he arrives, we'll start.",
    "why": "Настоящее время, и *he* — arrive{o:s}."
   },
   {
    "bad": "You can't go out until you finished your homework.",
    "good": "You can't go out until you've finished your homework.",
    "why": "Сделаешь к тому моменту — Present Perfect: *you've finished*."
   }
  ],
  "remember": "*will* — только в главной части. После *when, as soon as, until…* — {g:настоящее время}: I'll text you {b:when} I {g:arrive}.",
  "note": "Если часть с when стоит первой — ставим запятую: When I get home, I'll call you. Если второй — без запятой: I'll call you when I get home.",
  "examples": [
   {
    "en": "I'll send you the photos as soon as I get home.",
    "ru": "Я пришлю тебе фотографии, как только приду домой."
   },
   {
    "en": "Don't turn off the computer until the update has finished.",
    "ru": "Не выключай компьютер, пока не закончится обновление."
   },
   {
    "en": "When my brother finishes school, he'll study IT.",
    "ru": "Когда брат окончит школу, он будет изучать информатику."
   },
   {
    "en": "Read the instructions before you install the program.",
    "ru": "Прочитай инструкцию, перед тем как устанавливать программу."
   },
   {
    "en": "Once I've saved enough money, I'll buy a new tablet.",
    "ru": "Как только накоплю достаточно денег, куплю новый планшет."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "После *when, as soon as, before, until* — настоящее время, без will. *will* — в главной части.",
   "items": [
    {
     "q": "I'll text you as soon as I ___ at the station.",
     "opts": [
      {
       "t": "arrive",
       "why": "После *as soon as* о будущем — Present Simple: *as soon as I arrive*.",
       "ok": true
      },
      {
       "t": "will arrive",
       "why": "После *as soon as* will не ставим: *as soon as I arrive*."
      },
      {
       "t": "arrived",
       "why": "*arrived* — прошедшее. Речь о будущем, а после *as soon as* — Present Simple: *arrive*."
      }
     ],
     "retry": {
      "q": "We'll start the game when everybody ___ here.",
      "opts": [
       {
        "t": "is",
        "why": "После *when* о будущем — Present Simple. *everybody* — как he / she: *is*.",
        "ok": true
       },
       {
        "t": "will be",
        "why": "После *when* will не ставим: *when everybody is here*."
       },
       {
        "t": "are",
        "why": "*everybody* по-английски — как he / she: *is*, а не are."
       }
      ]
     }
    },
    {
     "q": "When Dad ___ home, he'll help me with my laptop.",
     "opts": [
      {
       "t": "comes",
       "why": "После *when* — Present Simple. *Dad* — он: *comes*.",
       "ok": true
      },
      {
       "t": "will come",
       "why": "После *when* will не ставим: *When Dad comes*."
      },
      {
       "t": "come",
       "why": "*Dad* — он: в Present Simple нужен *-s*: *comes*."
      }
     ],
     "retry": {
      "q": "Before my sister ___ to bed, she'll charge her phone.",
      "opts": [
       {
        "t": "goes",
        "why": "После *before* — Present Simple. *my sister* — она: *goes*.",
        "ok": true
       },
       {
        "t": "will go",
        "why": "После *before* will не ставим: *Before my sister goes*."
       },
       {
        "t": "go",
        "why": "*my sister* — она: в Present Simple нужен *-es*: *goes*."
       }
      ]
     }
    },
    {
     "q": "Don't touch the printer until I ___ it.",
     "opts": [
      {
       "t": "have fixed",
       "why": "«Пока я не починю (до конца)» — после *until* Present Perfect: *until I have fixed it*.",
       "ok": true
      },
      {
       "t": "will fix",
       "why": "После *until* will не ставим: *until I have fixed it* (или *until I fix it*)."
      },
      {
       "t": "fixed",
       "why": "*fixed* — прошедшее. Речь о будущем: *until I have fixed it*."
      }
     ],
     "retry": {
      "q": "You can play games after you ___ your homework.",
      "opts": [
       {
        "t": "have done",
        "why": "«После того как (уже) сделаешь» — Present Perfect: *after you have done*.",
        "ok": true
       },
       {
        "t": "will do",
        "why": "После *after* will не ставим: *after you have done* (или *after you do*)."
       },
       {
        "t": "did",
        "why": "*did* — прошедшее. Речь о будущем: *after you have done*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Лишний will",
   "hint": "will можно в главной части. После *when, as soon as, until, before* — нельзя.",
   "items": [
    {
     "task": "Нажми на все will, которые стоят не на своём месте.",
     "why": "Лишние will: *as soon as I will get* → *as soon as I get*, *When Dad will come* → *When Dad comes*.",
     "text": "I'll send you the photos as soon as I will get home. When Dad will come back, he'll fix my laptop. Before you leave, please turn off the printer.",
     "ok": [
      9,
      14
     ],
     "notes": {
      "0": "*I'll* — верно: это главная часть, в ней will нужен.",
      "17": "*he'll* — верно: главная часть, в ней will нужен."
     },
     "retry": {
      "task": "Нажми на все will, которые стоят не на своём месте.",
      "why": "Лишние will: *When the film will end* → *When the film ends*, *until you will finish* → *until you finish*.",
      "text": "When the film will end, we'll go for a pizza. I'll wait for you until you will finish your homework. As soon as Mum gets home, we'll have dinner.",
      "ok": [
       3,
       16
      ],
      "notes": {
       "10": "*I'll* — верно: это главная часть, в ней will нужен.",
       "26": "*we'll* — верно: главная часть, в ней will нужен."
      }
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Поставь глагол из скобок в нужную форму. Помни, где нужен will, а где нет.",
   "hint": "После *when, as soon as, until, before, after* — Present Simple (или Present Perfect, если важно, что сначала закончится). В главной части — *will*.",
   "items": [
    {
     "q": "I'll lend you my headphones when I ___ (get) back.",
     "answers": [
      "get"
     ],
     "why": "После *when* о будущем — Present Simple: *when I get back*.",
     "wrong": [
      {
       "a": [
        "will get",
        "'ll get"
       ],
       "why": "После *when* will не ставим: *when I get back*."
      },
      {
       "a": [
        "got"
       ],
       "why": "*got* — прошедшее. Речь о будущем: *when I get back*."
      }
     ],
     "other": "После when — Present Simple.",
     "retry": {
      "q": "We'll leave as soon as the taxi ___ (arrive).",
      "answers": [
       "arrives"
      ],
      "why": "После *as soon as* — Present Simple. *the taxi* — оно: *arrives*.",
      "wrong": [
       {
        "a": [
         "will arrive"
        ],
        "why": "После *as soon as* will не ставим: *as soon as the taxi arrives*."
       },
       {
        "a": [
         "arrive"
        ],
        "why": "*the taxi* — он (it): нужен *-s*: *arrives*."
       }
      ],
      "other": "После as soon as — Present Simple."
     }
    },
    {
     "q": "When my brother ___ (finish) school, he'll study robotics.",
     "answers": [
      "finishes",
      "has finished"
     ],
     "why": "После *when* — Present Simple: *finishes* (можно и *has finished* — «когда уже окончит»).",
     "wrong": [
      {
       "a": [
        "will finish"
       ],
       "why": "После *when* will не ставим: *When my brother finishes school*."
      },
      {
       "a": [
        "finish"
       ],
       "why": "*my brother* — он: нужен *-es*: *finishes*."
      },
      {
       "a": [
        "finishs"
       ],
       "why": "После *-sh* добавляем *-es*: *finishes*."
      }
     ],
     "other": "После when — Present Simple, he / she — с -s / -es.",
     "retry": {
      "q": "As soon as Ann ___ (watch) the video, she'll send you the link.",
      "answers": [
       "watches",
       "has watched"
      ],
      "why": "После *as soon as* — Present Simple: *watches* (можно и *has watched* — «как только посмотрит до конца»).",
      "wrong": [
       {
        "a": [
         "will watch"
        ],
        "why": "После *as soon as* will не ставим: *As soon as Ann watches*."
       },
       {
        "a": [
         "watch"
        ],
        "why": "*Ann* — она: нужен *-es*: *watches*."
       },
       {
        "a": [
         "watchs"
        ],
        "why": "После *-ch* добавляем *-es*: *watches*."
       }
      ],
      "other": "После as soon as — Present Simple, he / she — с -s / -es."
     }
    },
    {
     "q": "If you're tired, I ___ (finish) the project while you rest.",
     "answers": [
      "will finish",
      "'ll finish"
     ],
     "why": "Это главная часть — в ней будущее с *will*: *I'll finish*. А после *while* — настоящее (*you rest*).",
     "wrong": [
      {
       "a": [
        "finish"
       ],
       "why": "Это главная часть, а не часть с while. Здесь нужен *will*: *I'll finish*."
      },
      {
       "a": [
        "finished"
       ],
       "why": "Речь о будущем, это главная часть: *will finish*."
      }
     ],
     "other": "Главная часть — will + глагол.",
     "retry": {
      "q": "Don't worry. I ___ (call) you as soon as I land.",
      "answers": [
       "will call",
       "'ll call"
      ],
      "why": "Это главная часть — в ней будущее с *will*: *I'll call*. А после *as soon as* — настоящее (*I land*).",
      "wrong": [
       {
        "a": [
         "call"
        ],
        "why": "Это главная часть, а не часть с as soon as. Здесь нужен *will*: *I'll call*."
       },
       {
        "a": [
         "called"
        ],
        "why": "Речь о будущем, это главная часть: *will call*."
       }
      ],
      "other": "Главная часть — will + глагол."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Собери предложение",
   "say": "Соедини начало и конец.",
   "hint": "Подбирай по смыслу и по форме: will — в главной части, после when / until / before / as soon as — настоящее время.",
   "items": [
    {
     "pairs": [
      {
       "l": "I'll check the app",
       "r": "as soon as I wake up.",
       "why": "*as soon as I wake up* — настоящее время после as soon as."
      },
      {
       "l": "Wait in the hall",
       "r": "until the teacher calls you.",
       "why": "*until the teacher calls* — настоящее время после until."
      },
      {
       "l": "Save your work",
       "r": "before you close the program.",
       "why": "*before you close* — настоящее время после before."
      },
      {
       "l": "We'll watch the film",
       "r": "after we've had dinner.",
       "why": "*after we've had dinner* — Present Perfect: сначала поужинаем, потом фильм."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I'll tell you the news",
        "r": "when I see you.",
        "why": "*when I see you* — настоящее время после when."
       },
       {
        "l": "Don't open the box",
        "r": "until your birthday comes.",
        "why": "*until your birthday comes* — настоящее время после until."
       },
       {
        "l": "Charge the drone",
        "r": "before you fly it.",
        "why": "*before you fly* — настоящее время после before."
       },
       {
        "l": "You can go out",
        "r": "after you've tidied your room.",
        "why": "*after you've tidied* — Present Perfect: сначала уберёшь, потом гулять."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Сломанный телефон",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "После *when, as soon as, until, before* — настоящее время. *will* — в главной части.",
   "items": [
    {
     "names": [
      "Nick",
      "Emma"
     ],
     "scene": "Ник сдал телефон в ремонт. Эмма волнуется, как с ним связаться.",
     "lines": [
      {
       "who": 1,
       "t": "How can I call you? Your phone's broken!"
      },
      {
       "who": 0,
       "t": "It's at the repair shop. I'll call you as soon as I ___ it back.",
       "opts": [
        {
         "t": "get",
         "why": "После *as soon as* — Present Simple: *as soon as I get it back*.",
         "ok": true
        },
        {
         "t": "will get",
         "why": "После *as soon as* will не ставим: *as soon as I get*."
        },
        {
         "t": "got",
         "why": "*got* — прошедшее. Речь о будущем: *get*."
        }
       ]
      },
      {
       "who": 1,
       "t": "But that could take ages!"
      },
      {
       "who": 0,
       "t": "No, it'll be ready on Friday. Until it ___ ready, I'll use my mum's old phone.",
       "opts": [
        {
         "t": "is",
         "why": "После *until* — Present Simple: *until it is ready*.",
         "ok": true
        },
        {
         "t": "will be",
         "why": "После *until* will не ставим: *until it is ready*."
        },
        {
         "t": "be",
         "why": "Нужна форма для it: *is*."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK. And when you ___ it from the shop, send me a message!",
       "opts": [
        {
         "t": "have collected",
         "why": "После *when* — Present Perfect: «когда уже заберёшь»: *when you have collected it*.",
         "ok": true
        },
        {
         "t": "will collect",
         "why": "После *when* will не ставим: *when you have collected* (или *when you collect*)."
        },
        {
         "t": "will have collected",
         "why": "После *when* will не ставим, даже в такой форме: *when you have collected*."
        }
       ]
      },
      {
       "who": 0,
       "t": "I will!"
      }
     ],
     "why": "После *as soon as, until, when* — настоящее время (Present Simple или Present Perfect). will — только в главной части.",
     "retry": {
      "names": [
       "Leo",
       "Mia"
      ],
      "scene": "Лео и Миа договариваются вместе делать проект.",
      "lines": [
       {
        "who": 0,
        "t": "Can you come round to work on our project?"
       },
       {
        "who": 1,
        "t": "Sure! I'll come after I ___ lunch.",
        "opts": [
         {
          "t": "have",
          "why": "После *after* — Present Simple: *after I have lunch*.",
          "ok": true
         },
         {
          "t": "will have",
          "why": "После *after* will не ставим: *after I have lunch*."
         },
         {
          "t": "had",
          "why": "*had* — прошедшее. Речь о будущем: *have*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great. I'll set up the laptop before you ___.",
        "opts": [
         {
          "t": "arrive",
          "why": "После *before* — Present Simple: *before you arrive*.",
          "ok": true
         },
         {
          "t": "will arrive",
          "why": "После *before* will не ставим: *before you arrive*."
         },
         {
          "t": "arrives",
          "why": "*you* — без -s: *arrive*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And as soon as we ___ the slides, let's send them to the teacher.",
        "opts": [
         {
          "t": "have finished",
          "why": "После *as soon as* — Present Perfect: «как только (уже) закончим»: *have finished*.",
          "ok": true
         },
         {
          "t": "will finish",
          "why": "После *as soon as* will не ставим: *have finished* (или *finish*)."
         },
         {
          "t": "finished",
          "why": "*finished* — прошедшее. Речь о будущем: *have finished*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Deal! I'll open the door when you ___ the bell.",
        "opts": [
         {
          "t": "ring",
          "why": "После *when* — Present Simple: *when you ring*.",
          "ok": true
         },
         {
          "t": "will ring",
          "why": "После *when* will не ставим: *when you ring*."
         },
         {
          "t": "rings",
          "why": "*you* — без -s: *ring*."
         }
        ]
       }
      ],
      "why": "После *after, before, as soon as, when* — настоящее время (Present Simple или Present Perfect). will — только в главной части."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Соедини два предложения",
   "say": "Соедини два предложения в одно с помощью слова в скобках.",
   "hint": "Часть со словом из скобок — в настоящем времени (без will). Другая часть — с will. Часть с when / after впереди — ставь запятую.",
   "items": [
    {
     "src": "I'll finish my project. Then I'll watch the film. (after)",
     "task": "Начни с After…",
     "answers": [
      "After I finish my project, I'll watch the film.",
      "I'll watch the film after I finish my project.",
      "After I finish my project, I will watch the film.",
      "I will watch the film after I finish my project.",
      "After I've finished my project, I'll watch the film.",
      "I'll watch the film after I've finished my project.",
      "After I've finished my project, I will watch the film.",
      "I will watch the film after I've finished my project.",
      "After I have finished my project, I'll watch the film.",
      "I'll watch the film after I have finished my project.",
      "After I have finished my project, I will watch the film.",
      "I will watch the film after I have finished my project."
     ],
     "why": "После *after* — настоящее время: *After I finish (have finished) my project, I'll watch the film*.",
     "wrong": [
      {
       "a": [
        "After I'll finish my project, I'll watch the film.",
        "After I will finish my project, I will watch the film.",
        "After I will finish my project, I'll watch the film."
       ],
       "why": "После *after* will не ставим: *After I finish my project*."
      }
     ],
     "other": "After + I finish my project, + I'll watch the film.",
     "retry": {
      "src": "I'll get home. Then I'll call you. (when)",
      "task": "Начни с When…",
      "answers": [
       "When I get home, I'll call you.",
       "I'll call you when I get home.",
       "When I get home, I will call you.",
       "I will call you when I get home.",
       "When I have got home, I'll call you.",
       "I'll call you when I have got home.",
       "When I have got home, I will call you.",
       "I will call you when I have got home.",
       "When I've got home, I'll call you.",
       "I'll call you when I've got home.",
       "When I've got home, I will call you.",
       "I will call you when I've got home."
      ],
      "why": "После *when* — настоящее время: *When I get home, I'll call you*.",
      "wrong": [
       {
        "a": [
         "When I'll get home, I'll call you.",
         "When I will get home, I will call you.",
         "When I will get home, I'll call you."
        ],
        "why": "После *when* will не ставим: *When I get home*."
       }
      ],
      "other": "When + I get home, + I'll call you."
     }
    },
    {
     "src": "The rain will stop. Then we'll go out. (as soon as)",
     "task": "Начни с As soon as…",
     "answers": [
      "As soon as the rain stops, we'll go out.",
      "We'll go out as soon as the rain stops.",
      "As soon as the rain stops, we will go out.",
      "We will go out as soon as the rain stops.",
      "As soon as the rain has stopped, we'll go out.",
      "We'll go out as soon as the rain has stopped.",
      "As soon as the rain has stopped, we will go out.",
      "We will go out as soon as the rain has stopped."
     ],
     "why": "После *as soon as* — настоящее время: *As soon as the rain stops, we'll go out*.",
     "wrong": [
      {
       "a": [
        "As soon as the rain will stop, we'll go out.",
        "As soon as the rain will stop, we will go out."
       ],
       "why": "После *as soon as* will не ставим: *As soon as the rain stops*."
      },
      {
       "a": [
        "As soon as the rain stop, we'll go out."
       ],
       "why": "*the rain* — оно: *stops*."
      }
     ],
     "other": "As soon as + the rain stops, + we'll go out.",
     "retry": {
      "src": "You'll turn off the computer. Then you'll go to bed. (before)",
      "task": "Соедини с before: You'll turn off the computer before…",
      "answers": [
       "Before you go to bed, you'll turn off the computer.",
       "You'll turn off the computer before you go to bed.",
       "Before you go to bed, you will turn off the computer.",
       "You will turn off the computer before you go to bed."
      ],
      "why": "После *before* — настоящее время: *You'll turn off the computer before you go to bed*.",
      "wrong": [
       {
        "a": [
         "You'll turn off the computer before you'll go to bed.",
         "You will turn off the computer before you will go to bed."
        ],
        "why": "После *before* will не ставим: *before you go to bed*."
       }
      ],
      "other": "You'll turn off the computer + before + you go to bed."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "will или нет?",
   "say": "Подумай, что нужно на месте пропуска, и разложи предложения по столбикам.",
   "hint": "Пропуск после *when / as soon as / until / before / after*? Тогда без will. Пропуск в главной части? Тогда will.",
   "items": [
    {
     "cols": [
      "Нужно will",
      "Без will (настоящее время)"
     ],
     "why": "will — в главной части. После when, as soon as, until, before, after — настоящее время.",
     "cards": [
      {
       "t": "I ___ (send) you a message when I arrive.",
       "c": 0,
       "why": "Главная часть — *I'll send*."
      },
      {
       "t": "I'll send you a message when I ___ (arrive).",
       "c": 1,
       "why": "После *when* — *I arrive*."
      },
      {
       "t": "We ___ (start) as soon as Tom comes.",
       "c": 0,
       "why": "Главная часть — *We'll start*."
      },
      {
       "t": "Wait here until the bus ___ (come).",
       "c": 1,
       "why": "После *until* — *the bus comes*."
      },
      {
       "t": "Before you ___ (leave), close the window.",
       "c": 1,
       "why": "После *before* — *you leave*."
      },
      {
       "t": "After the lesson ends, I ___ (help) you.",
       "c": 0,
       "why": "Главная часть — *I'll help*."
      }
     ],
     "retry": {
      "cols": [
       "Нужно will",
       "Без will (настоящее время)"
      ],
      "why": "will — в главной части. После when, as soon as, until, before, after — настоящее время.",
      "cards": [
       {
        "t": "When the update finishes, the phone ___ (restart).",
        "c": 0,
        "why": "Главная часть — *the phone will restart*."
       },
       {
        "t": "The phone will restart when the update ___ (finish).",
        "c": 1,
        "why": "После *when* — *the update finishes*."
       },
       {
        "t": "I ___ (wait) for you until you're ready.",
        "c": 0,
        "why": "Главная часть — *I'll wait*."
       },
       {
        "t": "As soon as I ___ (find) the charger, I'll bring it.",
        "c": 1,
        "why": "После *as soon as* — *I find*."
       },
       {
        "t": "Please wash your hands before you ___ (eat).",
        "c": 1,
        "why": "После *before* — *you eat*."
       },
       {
        "t": "After we buy the tickets, we ___ (go) for a coffee.",
        "c": 0,
        "why": "Главная часть — *we'll go*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "После when / as soon as / after — Present Simple. Не забудь -s / -es с he, she, it и everybody.",
   "items": [
    {
     "s": "When Dad come home, he'll fix my laptop.",
     "bad": 2,
     "pick": {
      "4": "*he'll* — верно: в главной части нужен will. Ошибка в части с when."
     },
     "fix": [
      "comes"
     ],
     "why": "После *when* — Present Simple; *Dad* — он: *comes*.",
     "wrong": [
      {
       "a": [
        "will come"
       ],
       "why": "После *when* will не ставим: *When Dad comes*."
      }
     ],
     "retry": {
      "s": "As soon as my sister find her charger, she'll call you.",
      "bad": 5,
      "pick": {
       "8": "*she'll* — верно: в главной части нужен will. Ошибка в части с as soon as."
      },
      "fix": [
       "finds"
      ],
      "why": "После *as soon as* — Present Simple; *my sister* — она: *finds*.",
      "wrong": [
       {
        "a": [
         "will find"
        ],
        "why": "После *as soon as* will не ставим: *As soon as my sister finds*."
       }
      ]
     }
    },
    {
     "s": "We'll start the game after everybody arrive.",
     "bad": 6,
     "fix": [
      "arrives",
      "has arrived"
     ],
     "why": "После *after* — Present Simple; *everybody* — как he / she: *arrives* (можно *has arrived*).",
     "wrong": [
      {
       "a": [
        "will arrive"
       ],
       "why": "После *after* will не ставим: *after everybody arrives*."
      }
     ],
     "retry": {
      "s": "I'll lend you this book after my brother read it.",
      "bad": 8,
      "fix": [
       "reads",
       "has read"
      ],
      "why": "После *after* — Present Simple; *my brother* — он: *reads* (лучше *has read* — «когда уже прочитает»).",
      "wrong": [
       {
        "a": [
         "will read"
        ],
        "why": "После *after* will не ставим: *after my brother has read it*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "После when / as soon as / until / before / after — настоящее время. will — в главной части.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "После when, as soon as, until, before, after о будущем — Present Simple или Present Perfect. will — только в главной части.",
     "rows": [
      {
       "s": "I'll call you when I will be at home.",
       "ok": false,
       "why": "После *when* — без will: *when I am at home*.",
       "brief": "when I am."
      },
      {
       "s": "As soon as the film starts, turn off your phone.",
       "ok": true,
       "why": "Да: после *as soon as* — Present Simple: *starts*.",
       "brief": "as soon as + starts."
      },
      {
       "s": "I won't go to bed until I've finished this level.",
       "ok": true,
       "why": "Да: после *until* — Present Perfect: *I've finished*.",
       "brief": "until I've finished."
      },
      {
       "s": "Before you will buy a laptop, read the reviews.",
       "ok": false,
       "why": "После *before* — без will: *Before you buy*.",
       "brief": "Before you buy."
      },
      {
       "s": "When we get to the station, we'll text you.",
       "ok": true,
       "why": "Да: *when we get* — настоящее, *we'll text* — главная часть.",
       "brief": "Верно."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "После when, as soon as, until, before, after о будущем — Present Simple или Present Perfect. will — только в главной части.",
      "rows": [
       {
        "s": "We'll go to the beach as soon as the sun comes out.",
        "ok": true,
        "why": "Да: после *as soon as* — Present Simple: *comes out*.",
        "brief": "Верно."
       },
       {
        "s": "Wait here until I will come back.",
        "ok": false,
        "why": "После *until* — без will: *until I come back*.",
        "brief": "until I come."
       },
       {
        "s": "After I've read the book, I'll give it to you.",
        "ok": true,
        "why": "Да: после *after* — Present Perfect: *I've read*.",
        "brief": "Верно."
       },
       {
        "s": "When Kate will get her new phone, she'll send us a photo.",
        "ok": false,
        "why": "После *when* — без will: *When Kate gets*.",
        "brief": "When Kate gets."
       },
       {
        "s": "I'll ask him when he arrive.",
        "ok": false,
        "why": "После *when* — Present Simple, *he* — с -s: *when he arrives*.",
        "brief": "he arrives."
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
   "hint": "will — в главной части. После *as soon as / until* — настоящее время.",
   "items": [
    {
     "ru": "Я позвоню тебе, как только приду домой.",
     "words": [
      "I'll",
      "call",
      "you",
      "as",
      "soon",
      "as",
      "I",
      "get",
      "home"
     ],
     "answer": "I'll call you as soon as I get home.",
     "alt": [
      "As soon as I get home I'll call you."
     ],
     "extra": [
      "will"
     ],
     "extraWhy": {
      "will": "После *as soon as* will не ставим: *as soon as I get home*."
     },
     "why": "Главная часть — *I'll call you*, после *as soon as* — настоящее время: *I get home*.",
     "wrong": [
      {
       "a": "I'll call you as soon as home I get.",
       "why": "После *as soon as* обычный порядок: кто + глагол + остальное — *I get home*."
      }
     ],
     "retry": {
      "ru": "Не уходи, пока не закончится фильм.",
      "words": [
       "don't",
       "leave",
       "until",
       "the",
       "film",
       "ends"
      ],
      "answer": "Don't leave until the film ends.",
      "extra": [
       "will"
      ],
      "extraWhy": {
       "will": "После *until* will не ставим: *until the film ends*."
      },
      "why": "После *until* — настоящее время: *the film ends*.",
      "wrong": [
       {
        "a": "Don't leave the film until ends.",
        "why": "После *until* — кто + глагол: *until the film ends*."
       }
      ]
     }
    }
   ]
  }
 ]
};
