/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-ing-or-to-same",
 "grade": 10,
 "group": "10+",
 "module": "Module 2 · Living & Spending",
 "topic": "Infinitive vs -ing (difference in meaning)",
 "title": "begin to / begin -ing, hate -ing / hate to",
 "memo": {
  "rule": "После *begin, start, continue, intend* можно и {b:to + V}, и {o:V-ing} — смысл не меняется. Одно исключение: если сам глагол уже с -ing (*is starting*), дальше только {b:to + V}. А у *hate* смысл зависит от формы.",
  "table": {
   "title": "begin, start, continue, intend — и так, и так",
   "head": [
    "С to",
    "С -ing"
   ],
   "rows": [
    [
     "She started {b:to save} money.",
     "She started {o:saving} money.\nОна начала копить деньги."
    ],
    [
     "We continued {b:to talk}.",
     "We continued {o:talking}.\nМы продолжали разговаривать."
    ],
    [
     "Prices are starting {b:to rise}.",
     "{r:Prices are starting rising.}\nдве -ing подряд — нельзя"
    ]
   ]
  },
  "tables": [
   {
    "title": "hate: смысл зависит от формы",
    "head": [
     "Форма",
     "Значит",
     "Пример"
    ],
    "rows": [
     [
      "hate + V{o:‑ing}",
      "*терпеть не могу*\n(вообще, всегда)",
      "I hate {o:queuing} in shops.\nТерпеть не могу стоять в очередях."
     ],
     [
      "hate + {b:to} V",
      "*неловко, не хочется*\n(прямо сейчас)",
      "I hate {b:to ask}, but can you help?\nНеловко просить, но не поможешь?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "It's beginning raining.",
    "good": "It's beginning to rain.",
    "why": "Две -ing подряд нельзя."
   },
   {
    "bad": "She started save money.",
    "good": "She started saving / to save money.",
    "why": "Нужно *to* или *-ing*, голый глагол нельзя."
   },
   {
    "bad": "I hate bothering you, but I need help.",
    "good": "I hate to bother you, but I need help.",
    "why": "Неловко прямо сейчас — *hate to*."
   }
  ],
  "remember": "Глагол уже с {o:-ing} (*is starting, is beginning, is continuing*) → дальше только {b:to + V}.",
  "note": "*intend* — собираться, намереваться. *I hate to say this, but…* — вежливое начало неприятной новости.",
  "examples": [
   {
    "en": "Last summer Tom started doing a part-time job.",
    "ru": "Прошлым летом Том начал подрабатывать."
   },
   {
    "en": "We intend to open a savings account.",
    "ru": "Мы собираемся открыть сберегательный счёт."
   },
   {
    "en": "The shop is beginning to get busy.",
    "ru": "В магазине начинает собираться народ."
   },
   {
    "en": "I hate spending my weekends in shopping centres.",
    "ru": "Терпеть не могу проводить выходные в торговых центрах."
   },
   {
    "en": "I hate to tell you this, but the shop is closed.",
    "ru": "Не хочется тебя огорчать, но магазин закрыт."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "Глагол уже с -ing (*is starting*) — дальше только *to V*. Голый глагол после begin / start / continue нельзя. *I hate to…, but…* — неловко прямо сейчас.",
   "items": [
    {
     "q": "Look at my piggy bank! My savings are beginning ___.",
     "opts": [
      {
       "t": "to grow",
       "ok": true,
       "why": "*are beginning* уже с -ing, поэтому дальше — *to grow*."
      },
      {
       "t": "growing",
       "why": "Получится *beginning growing* — две -ing подряд. Так нельзя: *beginning to grow*."
      },
      {
       "t": "grow",
       "why": "После *begin* нужна частица *to* (или -ing): *to grow*."
      }
     ],
     "retry": {
      "q": "Hurry up! The shop assistants are starting ___ the shop.",
      "opts": [
       {
        "t": "to close",
        "ok": true,
        "why": "*are starting* уже с -ing, поэтому дальше — *to close*."
       },
       {
        "t": "closing",
        "why": "Получится *starting closing* — две -ing подряд. Так нельзя: *starting to close*."
       },
       {
        "t": "close",
        "why": "После *start* нужна частица *to* (или -ing): *to close*."
       }
      ]
     }
    },
    {
     "q": "Last year Sam began ___ his pocket money in a jar.",
     "opts": [
      {
       "t": "saving",
       "ok": true,
       "why": "*began* — без -ing, поэтому после него можно *saving* (и *to save* — смысл тот же)."
      },
      {
       "t": "save",
       "why": "Голый глагол после *begin* нельзя: *saving* или *to save*."
      },
      {
       "t": "saved",
       "why": "Прошедшее время уже есть в *began*. Дальше — *saving* или *to save*."
      }
     ],
     "retry": {
      "q": "After the holidays Emma continued ___ in her dad's café at weekends.",
      "opts": [
       {
        "t": "working",
        "ok": true,
        "why": "*continued* — без -ing, поэтому после него можно *working* (и *to work* — смысл тот же)."
       },
       {
        "t": "work",
        "why": "Голый глагол после *continue* нельзя: *working* или *to work*."
       },
       {
        "t": "worked",
        "why": "Прошедшее время уже есть в *continued*. Дальше — *working* или *to work*."
       }
      ]
     }
    },
    {
     "q": "I hate ___ you, but you've got paint on your new jacket.",
     "opts": [
      {
       "t": "to tell",
       "ok": true,
       "why": "Неловко сказать прямо сейчас — *hate to*: I hate *to tell* you, but…"
      },
      {
       "t": "telling",
       "why": "*hate + -ing* — «терпеть не могу вообще». А тут неловко сказать прямо сейчас: *hate to tell*."
      },
      {
       "t": "tell",
       "why": "После *hate* голый глагол нельзя. Неловко прямо сейчас — *to tell*."
      }
     ],
     "retry": {
      "q": "I hate ___ you, but I need to borrow some money.",
      "opts": [
       {
        "t": "to bother",
        "ok": true,
        "why": "Неловко беспокоить прямо сейчас — *hate to*: I hate *to bother* you, but…"
       },
       {
        "t": "bothering",
        "why": "*hate + -ing* — «терпеть не могу вообще». А тут неловко прямо сейчас: *hate to bother*."
       },
       {
        "t": "bother",
        "why": "После *hate* голый глагол нельзя. Неловко прямо сейчас — *to bother*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Один способ или два?",
   "say": "Какую форму можно поставить на место пропуска? Разложи по столбикам.",
   "hint": "Посмотри на сам глагол begin / start / continue / intend: есть у него -ing или нет?",
   "items": [
    {
     "cols": [
      "Можно и to + V, и V-ing",
      "Только to + V"
     ],
     "cards": [
      {
       "t": "She started … (save) for a new laptop.",
       "c": 0,
       "why": "*started* без -ing — можно *to save* и *saving*."
      },
      {
       "t": "She's starting … (save) for a new laptop.",
       "c": 1,
       "why": "*is starting* уже с -ing — только *to save*."
      },
      {
       "t": "We continued … (look) for a cheaper flat.",
       "c": 0,
       "why": "*continued* без -ing — можно *to look* и *looking*."
      },
      {
       "t": "Prices are beginning … (go) up.",
       "c": 1,
       "why": "*are beginning* уже с -ing — только *to go*."
      },
      {
       "t": "They intend … (buy) a second-hand car.",
       "c": 0,
       "why": "*intend* без -ing — можно *to buy* и *buying*."
      },
      {
       "t": "The baby is starting … (cry).",
       "c": 1,
       "why": "*is starting* уже с -ing — только *to cry*."
      }
     ],
     "why": "После begin / start / continue / intend — to + V или V-ing. Но если глагол сам уже с -ing (is starting) — только to + V.",
     "retry": {
      "cols": [
       "Можно и to + V, и V-ing",
       "Только to + V"
      ],
      "cards": [
       {
        "t": "My brother began … (sell) his old games online.",
        "c": 0,
        "why": "*began* без -ing — можно *to sell* и *selling*."
       },
       {
        "t": "My brother is beginning … (sell) his old games online.",
        "c": 1,
        "why": "*is beginning* уже с -ing — только *to sell*."
       },
       {
        "t": "Meg intends … (spend) less on sweets.",
        "c": 0,
        "why": "*intends* без -ing — можно *to spend* и *spending*."
       },
       {
        "t": "It's starting … (snow).",
        "c": 1,
        "why": "*is starting* уже с -ing — только *to snow*."
       },
       {
        "t": "The girls continued … (chat) after the film.",
        "c": 0,
        "why": "*continued* без -ing — можно *to chat* и *chatting*."
       },
       {
        "t": "Food is getting more expensive and people are starting … (complain).",
        "c": 1,
        "why": "*are starting* уже с -ing — только *to complain*."
       }
      ],
      "why": "После begin / start / continue / intend — to + V или V-ing. Но если глагол сам уже с -ing (is starting) — только to + V."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Поставь глагол из скобок в нужную форму. Если подходят две формы — впиши любую.",
   "hint": "begin, start, continue, intend — с to или с -ing, смысл тот же. Но если глагол уже с -ing (*is starting*) — дальше только *to V*.",
   "items": [
    {
     "q": "Kate intends ___ (spend) less money on clothes this year.",
     "answers": [
      "to spend",
      "spending"
     ],
     "why": "После *intend* — и *to spend*, и *spending*: смысл одинаковый.",
     "wrong": [
      {
       "a": [
        "spend"
       ],
       "why": "После *intend* нужна частица *to* или -ing: *to spend* / *spending*."
      },
      {
       "a": [
        "spent",
        "spends"
       ],
       "why": "Время уже показано в *intends*. Дальше — *to spend* или *spending*."
      }
     ],
     "other": "После intend — to + V или V-ing.",
     "retry": {
      "q": "Leo intends ___ (open) his own online shop one day.",
      "answers": [
       "to open",
       "opening"
      ],
      "why": "После *intend* — и *to open*, и *opening*: смысл одинаковый.",
      "wrong": [
       {
        "a": [
         "open"
        ],
        "why": "После *intend* нужна частица *to* или -ing: *to open* / *opening*."
       },
       {
        "a": [
         "opened",
         "opens"
        ],
        "why": "Время уже показано в *intends*. Дальше — *to open* или *opening*."
       }
      ],
      "other": "После intend — to + V или V-ing."
     }
    },
    {
     "q": "The queue is so long that the shop assistant is starting ___ (lose) her patience.",
     "answers": [
      "to lose"
     ],
     "why": "*is starting* уже с -ing, поэтому дальше только *to lose*.",
     "wrong": [
      {
       "a": [
        "losing"
       ],
       "why": "Получится *starting losing* — две -ing подряд. Нужно *to lose*."
      },
      {
       "a": [
        "lose"
       ],
       "why": "Нужна частица *to*: is starting *to lose*."
      }
     ],
     "other": "Глагол уже с -ing — дальше to + V.",
     "retry": {
      "q": "Look at the sky — it's beginning ___ (get) dark.",
      "answers": [
       "to get"
      ],
      "why": "*is beginning* уже с -ing, поэтому дальше только *to get*.",
      "wrong": [
       {
        "a": [
         "getting"
        ],
        "why": "Получится *beginning getting* — две -ing подряд. Нужно *to get*."
       },
       {
        "a": [
         "get"
        ],
        "why": "Нужна частица *to*: is beginning *to get*."
       }
      ],
      "other": "Глагол уже с -ing — дальше to + V."
     }
    },
    {
     "q": "After the break, the class continued ___ (discuss) how teenagers spend their money.",
     "answers": [
      "to discuss",
      "discussing"
     ],
     "why": "После *continued* — и *to discuss*, и *discussing*: смысл одинаковый.",
     "wrong": [
      {
       "a": [
        "discuss"
       ],
       "why": "Нужна частица *to* или -ing: *to discuss* / *discussing*."
      },
      {
       "a": [
        "discussed"
       ],
       "why": "Прошедшее время уже в *continued*. Дальше — *to discuss* или *discussing*."
      }
     ],
     "other": "После continue — to + V или V-ing.",
     "retry": {
      "q": "When the music stopped, everybody started ___ (dance) again.",
      "answers": [
       "to dance",
       "dancing"
      ],
      "why": "После *started* — и *to dance*, и *dancing*: смысл одинаковый.",
      "wrong": [
       {
        "a": [
         "dance"
        ],
        "why": "Нужна частица *to* или -ing: *to dance* / *dancing*."
       },
       {
        "a": [
         "danced"
        ],
        "why": "Прошедшее время уже в *started*. Дальше — *to dance* или *dancing*."
       }
      ],
      "other": "После start — to + V или V-ing."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Копим на фестиваль",
   "say": "Выбери подходящую форму в каждой реплике.",
   "hint": "Глагол уже с -ing — дальше *to V*. После *intend* голый глагол нельзя. *I hate to…, but…* — неловко прямо сейчас.",
   "items": [
    {
     "names": [
      "Kate",
      "Sam"
     ],
     "scene": "Кейт и Сэм копят на билеты на летний музыкальный фестиваль.",
     "lines": [
      {
       "who": 1,
       "t": "How much have you saved for the festival tickets?"
      },
      {
       "who": 0,
       "t": "About half. I started ___ my pocket money in January.",
       "opts": [
        {
         "t": "saving",
         "why": "*started* без -ing — можно *saving* (или *to save*).",
         "ok": true
        },
        {
         "t": "save",
         "why": "Голый глагол после *start* нельзя: *saving* или *to save*."
        },
        {
         "t": "saved",
         "why": "Прошедшее время уже в *started*. Дальше — *saving*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Good for you! I'm beginning ___ I won't have enough.",
       "opts": [
        {
         "t": "to think",
         "why": "*am beginning* уже с -ing — дальше *to think*.",
         "ok": true
        },
        {
         "t": "thinking",
         "why": "Две -ing подряд (*beginning thinking*) нельзя: *to think*."
        },
        {
         "t": "think",
         "why": "Нужна частица *to*: beginning *to think*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Well, I hate ___ it, but you spend a lot on snacks.",
       "opts": [
        {
         "t": "to say",
         "why": "Неловко сказать прямо сейчас — *hate to*: I hate *to say* it, but…",
         "ok": true
        },
        {
         "t": "saying",
         "why": "*hate + -ing* — «терпеть не могу вообще». Тут неловко сказать прямо сейчас: *hate to say*."
        },
        {
         "t": "say",
         "why": "После *hate* нужна частица *to*: *to say*."
        }
       ]
      },
      {
       "who": 1,
       "t": "True. From now on I intend ___ my lunch from home!",
       "opts": [
        {
         "t": "to bring",
         "why": "После *intend* — *to bring* (можно и *bringing*).",
         "ok": true
        },
        {
         "t": "bring",
         "why": "После *intend* голый глагол нельзя: *to bring*."
        },
        {
         "t": "brought",
         "why": "*intend* — о будущем, а после него нужна форма *to bring* или *bringing*."
        }
       ]
      }
     ],
     "why": "begin / start / continue / intend — to V или V-ing; две -ing подряд нельзя; I hate to…, but… — неловко прямо сейчас.",
     "retry": {
      "names": [
       "Emma",
       "Leo"
      ],
      "scene": "Эмма и Лео идут из школы и обсуждают подработку.",
      "lines": [
       {
        "who": 1,
        "t": "Do you still work at the café?"
       },
       {
        "who": 0,
        "t": "Yes, I continued ___ there after the summer.",
        "opts": [
         {
          "t": "working",
          "why": "*continued* без -ing — можно *working* (или *to work*).",
          "ok": true
         },
         {
          "t": "work",
          "why": "Голый глагол после *continue* нельзя: *working* или *to work*."
         },
         {
          "t": "worked",
          "why": "Прошедшее время уже в *continued*. Дальше — *working*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Lucky you. My parents are starting ___ about my spending.",
        "opts": [
         {
          "t": "to worry",
          "why": "*are starting* уже с -ing — дальше *to worry*.",
          "ok": true
         },
         {
          "t": "worrying",
          "why": "Две -ing подряд (*starting worrying*) нельзя: *to worry*."
         },
         {
          "t": "worry",
          "why": "Нужна частица *to*: starting *to worry*."
         }
        ]
       },
       {
        "who": 0,
        "t": "I hate ___ you, but you bought three new games last month.",
        "opts": [
         {
          "t": "to remind",
          "why": "Неловко напоминать прямо сейчас — *hate to*: I hate *to remind* you, but…",
          "ok": true
         },
         {
          "t": "reminding",
          "why": "*hate + -ing* — «терпеть не могу вообще». Тут неловко прямо сейчас: *hate to remind*."
         },
         {
          "t": "remind",
          "why": "После *hate* нужна частица *to*: *to remind*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I know. I intend ___ a job too!",
        "opts": [
         {
          "t": "to find",
          "why": "После *intend* — *to find* (можно и *finding*).",
          "ok": true
         },
         {
          "t": "find",
          "why": "После *intend* голый глагол нельзя: *to find*."
         },
         {
          "t": "found",
          "why": "*intend* — о будущем, а после него нужна форма *to find* или *finding*."
         }
        ]
       }
      ],
      "why": "begin / start / continue / intend — to V или V-ing; две -ing подряд нельзя; I hate to…, but… — неловко прямо сейчас."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "*started to do* = *started doing*. Но *is starting* — уже с -ing, поэтому дальше только *to V*.",
   "items": [
    {
     "src": "Tom started to do a part-time job last summer.",
     "task": "Скажи то же самое, но с -ing вместо to.",
     "answers": [
      "Tom started doing a part-time job last summer."
     ],
     "why": "После *start* можно и *to do*, и *doing* — смысл не меняется.",
     "wrong": [
      {
       "a": [
        "Tom started to doing a part-time job last summer."
       ],
       "why": "Или *to do*, или *doing* — вместе нельзя."
      },
      {
       "a": [
        "Tom started do a part-time job last summer."
       ],
       "why": "Голый глагол нельзя — нужно *doing*."
      }
     ],
     "other": "Замени to do на doing, остальное не меняй.",
     "retry": {
      "src": "We continued to talk about money for hours.",
      "task": "Скажи то же самое, но с -ing вместо to.",
      "answers": [
       "We continued talking about money for hours."
      ],
      "why": "После *continue* можно и *to talk*, и *talking* — смысл не меняется.",
      "wrong": [
       {
        "a": [
         "We continued to talking about money for hours."
        ],
        "why": "Или *to talk*, или *talking* — вместе нельзя."
       },
       {
        "a": [
         "We continued talk about money for hours."
        ],
        "why": "Голый глагол нельзя — нужно *talking*."
       }
      ],
      "other": "Замени to talk на talking, остальное не меняй."
     }
    },
    {
     "src": "Prices started to go up.",
     "task": "Скажи, что это происходит прямо сейчас. Начни: Prices are starting…",
     "answers": [
      "Prices are starting to go up."
     ],
     "why": "*are starting* уже с -ing — дальше только *to go*.",
     "wrong": [
      {
       "a": [
        "Prices are starting going up."
       ],
       "why": "Две -ing подряд (*starting going*) нельзя: *to go up*."
      },
      {
       "a": [
        "Prices are starting go up."
       ],
       "why": "Нужна частица *to*: *to go up*."
      }
     ],
     "other": "Начни: Prices are starting — дальше to + глагол.",
     "retry": {
      "src": "It began to snow.",
      "task": "Скажи, что это происходит прямо сейчас. Начни: It's beginning…",
      "answers": [
       "It's beginning to snow.",
       "It is beginning to snow."
      ],
      "why": "*is beginning* уже с -ing — дальше только *to snow*.",
      "wrong": [
       {
        "a": [
         "It's beginning snowing.",
         "It is beginning snowing."
        ],
        "why": "Две -ing подряд (*beginning snowing*) нельзя: *to snow*."
       },
       {
        "a": [
         "It's beginning snow.",
         "It is beginning snow."
        ],
        "why": "Нужна частица *to*: *to snow*."
       }
      ],
      "other": "Начни: It's beginning — дальше to + глагол."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Копилка Эми",
   "hint": "Ищи глагол, который сам уже с -ing (*is starting*, *is continuing*). После него -ing — ошибка.",
   "items": [
    {
     "task": "Нажми на все глаголы с -ing, которые стоят неправильно (там нужно to + V).",
     "text": "Amy is starting saving for a new bike. She began doing odd jobs last month. Now she is continuing washing cars at weekends. She hates asking her parents for money.",
     "ok": [
      3,
      19
     ],
     "notes": {
      "3": "*is starting* уже с -ing — нужно *to save*.",
      "10": "*began* без -ing — *doing* здесь верно.",
      "19": "*is continuing* уже с -ing — нужно *to wash*.",
      "25": "*hates asking* — «терпеть не может просить», здесь верно."
     },
     "why": "Ошибка — две -ing подряд: is starting saving → to save, is continuing washing → to wash.",
     "retry": {
      "task": "Нажми на все глаголы с -ing, которые стоят неправильно (там нужно to + V).",
      "text": "Jo is beginning writing a new story. She started working on it in May. Her sisters are starting asking about the ending. Meg intends reading it first.",
      "ok": [
       3,
       18
      ],
      "notes": {
       "3": "*is beginning* уже с -ing — нужно *to write*.",
       "9": "*started* без -ing — *working* здесь верно.",
       "18": "*are starting* уже с -ing — нужно *to ask*.",
       "24": "*intends* без -ing — *reading* здесь верно."
      },
      "why": "Ошибка — две -ing подряд: is beginning writing → to write, are starting asking → to ask."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "После begin / start / continue — *to V* или *V-ing*, но не голый глагол. Глагол уже с -ing — дальше только *to V*.",
   "items": [
    {
     "s": "Prices in our local shops are starting going up again.",
     "bad": 7,
     "fix": [
      "to go"
     ],
     "why": "*are starting* уже с -ing — две -ing подряд нельзя: *to go*.",
     "wrong": [
      {
       "a": [
        "go"
       ],
       "why": "Нужна частица *to*: are starting *to go*."
      }
     ],
     "pick": {
      "6": "*starting* на месте. Ошибка в глаголе после него: две -ing подряд нельзя."
     },
     "retry": {
      "s": "My little brother is beginning saving his pocket money.",
      "bad": 5,
      "fix": [
       "to save"
      ],
      "why": "*is beginning* уже с -ing — две -ing подряд нельзя: *to save*.",
      "wrong": [
       {
        "a": [
         "save"
        ],
        "why": "Нужна частица *to*: is beginning *to save*."
       }
      ],
      "pick": {
       "4": "*beginning* на месте. Ошибка в глаголе после него: две -ing подряд нельзя."
      }
     }
    },
    {
     "s": "Last month my sister started save for a holiday.",
     "bad": 5,
     "fix": [
      "saving",
      "to save"
     ],
     "why": "После *start* — *saving* или *to save*, голый глагол нельзя.",
     "wrong": [
      {
       "a": [
        "saved"
       ],
       "why": "Прошедшее время уже в *started*. Дальше — *saving* или *to save*."
      }
     ],
     "pick": {
      "4": "*started* на месте. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "The two friends continued spend too much on clothes.",
      "bad": 4,
      "fix": [
       "spending",
       "to spend"
      ],
      "why": "После *continue* — *spending* или *to spend*, голый глагол нельзя.",
      "wrong": [
       {
        "a": [
         "spent"
        ],
        "why": "Прошедшее время уже в *continued*. Дальше — *spending* или *to spend*."
       }
      ],
      "pick": {
       "3": "*continued* на месте. Ошибка в глаголе после него."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь глагол после begin / start / continue / intend: to V или V-ing — да, голый глагол и две -ing подряд — нет.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "We intend to buy our mum a present.",
       "ok": true,
       "why": "Всё верно: после *intend* можно *to V*.",
       "brief": "intend + to V."
      },
      {
       "s": "The baby is beginning crying.",
       "ok": false,
       "why": "Две -ing подряд нельзя: is beginning *to cry*.",
       "brief": "Нужно beginning to cry."
      },
      {
       "s": "He continued playing computer games all evening.",
       "ok": true,
       "why": "Всё верно: после *continue* можно V-ing.",
       "brief": "continue + V-ing."
      },
      {
       "s": "I hate to ask, but can you lend me a pound?",
       "ok": true,
       "why": "Всё верно: неловко просить прямо сейчас — *hate to*.",
       "brief": "hate to — неловко сейчас."
      },
      {
       "s": "She started help in a charity shop.",
       "ok": false,
       "why": "Голый глагол нельзя: started *helping* / *to help*.",
       "brief": "Нужно helping или to help."
      }
     ],
     "why": "begin / start / continue / intend — to V или V-ing, но не две -ing подряд. hate -ing — не люблю вообще; I hate to…, but… — неловко сейчас.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "My cousin began working in a bookshop.",
        "ok": true,
        "why": "Всё верно: после *begin* можно V-ing.",
        "brief": "begin + V-ing."
       },
       {
        "s": "The shop is starting selling cheaper clothes.",
        "ok": false,
        "why": "Две -ing подряд нельзя: is starting *to sell*.",
        "brief": "Нужно starting to sell."
       },
       {
        "s": "Sam intends to save half his pocket money.",
        "ok": true,
        "why": "Всё верно: после *intend* можно *to V*.",
        "brief": "intend + to V."
       },
       {
        "s": "I hate to interrupt, but the film is starting.",
        "ok": true,
        "why": "Всё верно: неловко перебивать прямо сейчас — *hate to*.",
        "brief": "hate to — неловко сейчас."
       },
       {
        "s": "They continued shop until the evening.",
        "ok": false,
        "why": "Голый глагол нельзя: continued *shopping* / *to shop*.",
        "brief": "Нужно shopping или to shop."
       }
      ],
      "why": "begin / start / continue / intend — to V или V-ing, но не две -ing подряд. hate -ing — не люблю вообще; I hate to…, but… — неловко сейчас."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что это значит?",
   "say": "Соедини английскую фразу с переводом.",
   "hint": "*hate + -ing* — терпеть не могу вообще; *I hate to…, but…* — неловко прямо сейчас. *intend* — собираться.",
   "items": [
    {
     "pairs": [
      {
       "l": "I hate asking my parents for money.",
       "r": "Терпеть не могу просить денег у родителей.",
       "why": "*hate + -ing* — не люблю вообще, всегда."
      },
      {
       "l": "I hate to ask, but can you lend me some money?",
       "r": "Неловко просить, но не одолжишь денег?",
       "why": "*hate to* — неловко сделать прямо сейчас."
      },
      {
       "l": "Prices began to rise.",
       "r": "Цены начали расти.",
       "why": "*begin to V* = *begin V-ing* — «начать»."
      },
      {
       "l": "We intend to open a savings account.",
       "r": "Мы собираемся открыть сберегательный счёт.",
       "why": "*intend* — «собираться, намереваться»."
      },
      {
       "l": "She continued working after lunch.",
       "r": "После обеда она продолжила работать.",
       "why": "*continue V-ing* = *continue to V* — «продолжать»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I hate getting up early at weekends.",
        "r": "Терпеть не могу рано вставать по выходным.",
        "why": "*hate + -ing* — не люблю вообще, всегда."
       },
       {
        "l": "I hate to say this, but we're late.",
        "r": "Не хочется это говорить, но мы опаздываем.",
        "why": "*hate to* — неловко сказать прямо сейчас."
       },
       {
        "l": "It's starting to rain.",
        "r": "Начинается дождь.",
        "why": "*is starting* — дальше только *to V*."
       },
       {
        "l": "They intend to sell their old car.",
        "r": "Они собираются продать старую машину.",
        "why": "*intend* — «собираться, намереваться»."
       },
       {
        "l": "We continued to walk.",
        "r": "Мы продолжали идти.",
        "why": "*continue to V* = *continue V-ing* — «продолжать»."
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
   "hint": "Глагол уже с -ing — дальше *to V*. Неловко прямо сейчас — *I hate to…, but…*",
   "items": [
    {
     "ru": "Цены начинают расти.",
     "words": [
      "Prices",
      "are",
      "starting",
      "to",
      "rise"
     ],
     "extra": [
      "rising"
     ],
     "answer": "Prices are starting to rise.",
     "why": "*are starting* уже с -ing — дальше *to rise*.",
     "extraWhy": {
      "rising": "Две -ing подряд (*starting rising*) нельзя: *to rise*."
     },
     "other": "Начни с Prices are starting, потом to + глагол.",
     "retry": {
      "ru": "Становится холодно.",
      "words": [
       "It's",
       "beginning",
       "to",
       "get",
       "cold"
      ],
      "extra": [
       "getting"
      ],
      "answer": "It's beginning to get cold.",
      "why": "*is beginning* уже с -ing — дальше *to get*.",
      "extraWhy": {
       "getting": "Две -ing подряд (*beginning getting*) нельзя: *to get*."
      },
      "other": "Начни с It's beginning, потом to + глагол."
     }
    },
    {
     "ru": "Неловко тебя беспокоить, но мне нужна помощь.",
     "words": [
      "I",
      "hate",
      "to",
      "bother",
      "you,",
      "but",
      "I",
      "need",
      "help"
     ],
     "extra": [
      "bothering"
     ],
     "answer": "I hate to bother you, but I need help.",
     "why": "Неловко прямо сейчас — *hate to*: I hate *to bother* you, but…",
     "extraWhy": {
      "bothering": "*hate bothering* — «терпеть не могу беспокоить вообще». Тут неловко прямо сейчас — *to bother*."
     },
     "other": "Начни с I hate to bother you, потом but…",
     "retry": {
      "ru": "Не хочется это говорить, но мы опаздываем.",
      "words": [
       "I",
       "hate",
       "to",
       "say",
       "this,",
       "but",
       "we're",
       "late"
      ],
      "extra": [
       "saying"
      ],
      "answer": "I hate to say this, but we're late.",
      "why": "Неловко сказать прямо сейчас — *hate to*: I hate *to say* this, but…",
      "extraWhy": {
       "saying": "*hate saying* — «терпеть не могу говорить вообще». Тут неловко прямо сейчас — *to say*."
      },
      "other": "Начни с I hate to say this, потом but…"
     },
     "alt": [
      "I need help, but I hate to bother you."
     ]
    }
   ]
  }
 ]
};
