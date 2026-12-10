/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-conditional-linkers",
 "grade": 9,
 "group": "10+",
 "module": "Module 7 · Staying safe",
 "topic": "Conditionals: linking words & inversion",
 "title": "unless, as long as, even if, otherwise: условные связки",
 "memo": {
  "rule": "Вместо if бывают и другие связки: «если не», «при условии, что», «даже если», «а что, если», «если бы не», «иначе». После них о будущем — Present, как после if.",
  "table": {
   "head": [
    "Связка",
    "По-русски",
    "Пример"
   ],
   "rows": [
    [
     "{b:unless}",
     "если *не*",
     "Don't swim {b:unless} there's a lifeguard.\nНе плавай, если нет спасателя."
    ],
    [
     "{b:provided / providing (that)}\n{b:as long as}\n{b:on condition (that)}",
     "только *при условии, что*",
     "You can go {b:as long as} you {g:call} us.\nМожешь пойти, только если позвонишь нам."
    ],
    [
     "{b:even if}",
     "*даже если*",
     "I'll go {b:even if} it rains.\nЯ пойду, даже если будет дождь."
    ],
    [
     "{b:what if}\n{b:supposing}",
     "*а что, если…?*\n*предположим*",
     "{b:What if} the lift stops?\nА что, если лифт застрянет?"
    ],
    [
     "{b:but for} + сущ.",
     "*если бы не*",
     "{b:But for} the map, we would have got lost.\nЕсли бы не карта, мы бы заблудились."
    ],
    [
     "{b:otherwise}\n{b:or else}",
     "*иначе, а то*",
     "Take a coat, {b:otherwise} you'll get cold.\nВозьми куртку, а то замёрзнешь."
    ]
   ]
  },
  "tables": [
   {
    "title": "will / would / should после if",
    "head": [
     "",
     "Зачем",
     "Пример"
    ],
    "rows": [
     [
      "{p:will}\n{p:would}",
      "вежливая *просьба*",
      "If you {p:would} follow me, …\nПройдите, пожалуйста, за мной, …"
     ],
     [
      "{p:will}",
      "*раздражение*: кто-то упорно так делает",
      "If you {p:will} leave the door open, the cat gets out!\nРаз ты всё время оставляешь дверь открытой, кошка убегает!"
     ],
     [
      "{p:should}",
      "*сомнение*: «если вдруг»",
      "If you {p:should} see a fire, call 999.\nЕсли вдруг увидишь пожар, звони 999."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Unless you don't hurry, we'll be late.",
    "good": "Unless you hurry, we'll be late.",
    "why": "*unless* уже значит «если не» — второе not не нужно."
   },
   {
    "bad": "You can go provided you will be home by ten.",
    "good": "You can go provided you are home by ten.",
    "why": "После provided, as long as, unless — Present, как после if."
   },
   {
    "bad": "Take a map, unless you'll get lost.",
    "good": "Take a map, otherwise you'll get lost.",
    "why": "«Иначе, а то» — *otherwise* или *or else*."
   }
  ],
  "remember": "{b:unless} = if {r:not}, второе not не ставим. После всех этих связок о будущем — Present: as long as you {g:call}, unless it {g:rains}.",
  "note": "but for + существительное или -ing: But for his dog's barking, nobody would have found him. После what if / supposing — Present (реальное) или Past (воображаемое): Supposing you got lost, what would you do?",
  "examples": [
   {
    "en": "You can borrow my bike provided that you wear a helmet.",
    "ru": "Можешь взять мой велосипед при условии, что наденешь шлем."
   },
   {
    "en": "Supposing you got lost in the forest, what would you do?",
    "ru": "Предположим, ты заблудился в лесу. Что бы ты сделал?"
   },
   {
    "en": "But for the lifeguard, the boy would have drowned.",
    "ru": "Если бы не спасатель, мальчик бы утонул."
   },
   {
    "en": "Lock the door, or else a burglar might get in.",
    "ru": "Запри дверь, а то может забраться вор."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что это значит?",
   "hint": "Вспомни таблицу: unless — «если не», even if — «даже если», as long as / provided — «только при условии», otherwise / or else — «иначе», what if / supposing — «а что, если», but for — «если бы не».",
   "items": [
    {
     "pairs": [
      {
       "l": "unless",
       "r": "если не",
       "why": "*unless* = if not: Don't swim unless there's a lifeguard."
      },
      {
       "l": "even if",
       "r": "даже если",
       "why": "*even if* — «даже если»: I'll go even if it rains."
      },
      {
       "l": "as long as",
       "r": "только при условии, что",
       "why": "*as long as* — «только если, при условии, что»."
      },
      {
       "l": "otherwise",
       "r": "иначе, а то",
       "why": "*otherwise* — «иначе»: Hurry, otherwise we'll be late."
      },
      {
       "l": "supposing",
       "r": "предположим, что",
       "why": "*supposing* — «предположим, что…»."
      },
      {
       "l": "but for",
       "r": "если бы не",
       "why": "*but for* + существительное — «если бы не»: But for the map…"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "providing",
        "r": "при условии, что",
        "why": "*providing (that)* — «при условии, что»."
       },
       {
        "l": "or else",
        "r": "а не то",
        "why": "*or else* — «а не то, иначе»: Run, or else you'll miss the bus."
       },
       {
        "l": "what if",
        "r": "а что, если…?",
        "why": "*what if* — «а что, если…?»: What if the lift stops?"
       },
       {
        "l": "unless",
        "r": "если только не",
        "why": "*unless* = if not — «если только не»."
       },
       {
        "l": "but for",
        "r": "если бы не было",
        "why": "*but for* + существительное — «если бы не было»."
       },
       {
        "l": "even if",
        "r": "даже в том случае, если",
        "why": "*even if* — «даже если, даже в том случае, если»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери связку",
   "say": "Выбери связку, которая подходит по смыслу.",
   "hint": "unless — «если не»; otherwise / or else — «иначе»; even if — «даже если»; what if / supposing — «а что, если / предположим».",
   "items": [
    {
     "q": "Don't swim in the sea ___ there's a lifeguard on the beach.",
     "opts": [
      {
       "t": "unless",
       "ok": true,
       "why": "«Не плавай, *если нет* спасателя» — *unless* = if not."
      },
      {
       "t": "even if",
       "why": "*even if* — «даже если»: «Не плавай, даже если есть спасатель» — нелогично. Нужно *unless*."
      },
      {
       "t": "otherwise",
       "why": "*otherwise* — «иначе», после него не идёт условие. Нужно *unless*."
      }
     ],
     "retry": {
      "q": "You can't go into the cave ___ you have a torch and a helmet.",
      "opts": [
       {
        "t": "unless",
        "ok": true,
        "why": "«Нельзя, *если нет* фонарика и шлема» — *unless* = if not."
       },
       {
        "t": "as long as",
        "why": "*as long as* — «при условии, что»: «Нельзя, при условии, что есть фонарик» — нелогично. Нужно *unless*."
       },
       {
        "t": "otherwise",
        "why": "*otherwise* — «иначе», после него не идёт условие. Нужно *unless*."
       }
      ]
     }
    },
    {
     "q": "Wear your helmet, ___ you could hurt your head.",
     "opts": [
      {
       "t": "otherwise",
       "ok": true,
       "why": "«Надень шлем, *иначе* можешь удариться» — *otherwise*."
      },
      {
       "t": "unless",
       "why": "*unless* — «если не»: «…если не ударишься» — бессмыслица. «Иначе» — *otherwise*."
      },
      {
       "t": "provided",
       "why": "*provided* — «при условии, что». Здесь нужно «иначе»: *otherwise*."
      }
     ],
     "retry": {
      "q": "Lock the back door, ___ a burglar might get in.",
      "opts": [
       {
        "t": "or else",
        "ok": true,
        "why": "«Запри дверь, *а то* может забраться вор» — *or else*."
       },
       {
        "t": "even if",
        "why": "*even if* — «даже если». Здесь нужно «а то, иначе»: *or else*."
       },
       {
        "t": "as long as",
        "why": "*as long as* — «при условии, что». Здесь нужно «а то»: *or else*."
       }
      ]
     }
    },
    {
     "q": "I'm going hiking ___ it rains — I love walking in the rain!",
     "opts": [
      {
       "t": "even if",
       "ok": true,
       "why": "Пойду *даже если* будет дождь — *even if*."
      },
      {
       "t": "unless",
       "why": "*unless* — «если не»: «Пойду, если не будет дождя». Но человек любит гулять под дождём: *even if*."
      },
      {
       "t": "provided",
       "why": "*provided* — «только при условии, что идёт дождь» — слишком строго. По смыслу «даже если»: *even if*."
      }
     ],
     "retry": {
      "q": "Grandma never takes the lift, ___ she has heavy bags — she's afraid of small spaces.",
      "opts": [
       {
        "t": "even if",
        "ok": true,
        "why": "Не ездит на лифте *даже если* сумки тяжёлые — *even if*."
       },
       {
        "t": "unless",
        "why": "*unless* — «если не»: «не ездит, если у неё нет сумок» — не то. Она боится лифта всегда: *even if*."
       },
       {
        "t": "as long as",
        "why": "*as long as* — «при условии, что» — не подходит по смыслу. Нужно *even if*."
       }
      ]
     }
    },
    {
     "q": "___ you got lost in the mountains — what would you do?",
     "opts": [
      {
       "t": "Supposing",
       "ok": true,
       "why": "«*Предположим*, ты заблудился в горах» — *Supposing*."
      },
      {
       "t": "Unless",
       "why": "*Unless* — «если не». Здесь «предположим»: *Supposing*."
      },
      {
       "t": "Otherwise",
       "why": "*Otherwise* — «иначе», им не начинают условие. Нужно *Supposing*."
      }
     ],
     "retry": {
      "q": "___ the lift stops between floors? I'm scared!",
      "opts": [
       {
        "t": "What if",
        "ok": true,
        "why": "«*А что, если* лифт застрянет?» — *What if*."
       },
       {
        "t": "Even if",
        "why": "*Even if* — «даже если», это не вопрос. Нужно *What if*."
       },
       {
        "t": "Provided",
        "why": "*Provided* — «при условии, что», это не вопрос. Нужно *What if*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Какая связка подходит?",
   "say": "Разложи предложения: какая связка встанет на место «…»?",
   "hint": "«Только при условии» — as long as / provided. «Если не» — unless. «Иначе, а то» — otherwise / or else. Подставь и проверь смысл.",
   "items": [
    {
     "cols": [
      "as long as / provided",
      "unless",
      "otherwise / or else"
     ],
     "cards": [
      {
       "t": "You can go to the party … you're home by ten.",
       "c": 0,
       "why": "«Можно, *при условии, что* вернёшься к десяти» — as long as / provided."
      },
      {
       "t": "We'll miss the bus … we hurry.",
       "c": 1,
       "why": "«Опоздаем, *если не* поторопимся» — unless."
      },
      {
       "t": "Take a map, … you'll get lost.",
       "c": 2,
       "why": "«Возьми карту, *а то* заблудишься» — otherwise / or else."
      },
      {
       "t": "You can swim here … a lifeguard is on duty.",
       "c": 0,
       "why": "«Можно плавать *при условии, что* есть спасатель» — as long as / provided."
      },
      {
       "t": "Don't call 999 … it's a real emergency.",
       "c": 1,
       "why": "«Не звони 999, *если это не* настоящая беда» — unless."
      },
      {
       "t": "Put on sun cream, … you'll get sunburnt.",
       "c": 2,
       "why": "«Намажься кремом, *а то* обгоришь» — otherwise / or else."
      }
     ],
     "why": "as long as / provided — «при условии»; unless — «если не»; otherwise / or else — «иначе».",
     "retry": {
      "cols": [
       "as long as / provided",
       "unless",
       "otherwise / or else"
      ],
      "cards": [
       {
        "t": "You can borrow my phone … you give it back tonight.",
        "c": 0,
        "why": "«Бери, *при условии, что* вернёшь вечером» — as long as / provided."
       },
       {
        "t": "I won't go climbing … the weather is good.",
        "c": 1,
        "why": "«Не пойду, *если не* будет хорошей погоды» — unless."
       },
       {
        "t": "Close the window, … the rain will come in.",
        "c": 2,
        "why": "«Закрой окно, *а то* дождь зальёт» — otherwise / or else."
       },
       {
        "t": "We can go to the beach … it doesn't rain.",
        "c": 0,
        "why": "«Пойдём на пляж *при условии, что* не будет дождя» — as long as / provided."
       },
       {
        "t": "The dog won't bite … you pull its tail.",
        "c": 1,
        "why": "«Собака не укусит, *если не* дёргать её за хвост» — unless."
       },
       {
        "t": "Hold the rail, … you might fall.",
        "c": 2,
        "why": "«Держись за перила, *а то* упадёшь» — otherwise / or else."
       }
      ],
      "why": "as long as / provided — «при условии»; unless — «если не»; otherwise / or else — «иначе»."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в нужной форме.",
   "hint": "После unless, provided, as long as о будущем — *Present*, как после if. unless уже значит «если не». but for — «если бы не»: о прошлом дальше *would have* + V3.",
   "items": [
    {
     "q": "You can borrow my bike provided that you ___ (wear) a helmet.",
     "answers": [
      "wear"
     ],
     "why": "После *provided* о будущем — Present, как после if: you *wear*.",
     "wrong": [
      {
       "a": [
        "will wear"
       ],
       "why": "После provided *will* не ставят — Present: wear."
      },
      {
       "a": [
        "wears"
       ],
       "why": "С you окончание -s не нужно: you wear."
      }
     ],
     "other": "Нужен глагол в Present Simple: wear.",
     "retry": {
      "q": "I'll lend you my torch as long as you ___ (bring) it back tomorrow.",
      "answers": [
       "bring"
      ],
      "why": "После *as long as* о будущем — Present, как после if: you *bring*.",
      "wrong": [
       {
        "a": [
         "will bring"
        ],
        "why": "После as long as *will* не ставят — Present: bring."
       },
       {
        "a": [
         "brings"
        ],
        "why": "С you окончание -s не нужно: you bring."
       }
      ],
      "other": "Нужен глагол в Present Simple: bring."
     }
    },
    {
     "q": "Unless you ___ (call) for help, nobody will find you.",
     "answers": [
      "call"
     ],
     "why": "*Unless* уже значит «если не» — глагол без not: Unless you *call*.",
     "wrong": [
      {
       "a": [
        "don't call",
        "do not call"
       ],
       "why": "*unless* уже значит «если не». С don't получится двойное отрицание. Нужно: call."
      },
      {
       "a": [
        "will call"
       ],
       "why": "После unless *will* не ставят — Present: call."
      }
     ],
     "other": "Нужен глагол в Present Simple без not: call.",
     "retry": {
      "q": "The alarm will go off unless you ___ (enter) the code.",
      "answers": [
       "enter"
      ],
      "why": "*Unless* уже значит «если не» — глагол без not: unless you *enter*.",
      "wrong": [
       {
        "a": [
         "don't enter",
         "do not enter"
        ],
        "why": "*unless* уже значит «если не». С don't получится двойное отрицание. Нужно: enter."
       },
       {
        "a": [
         "will enter"
        ],
        "why": "После unless *will* не ставят — Present: enter."
       }
      ],
      "other": "Нужен глагол в Present Simple без not: enter."
     }
    },
    {
     "q": "There was a big fire in our street last night. But for the firefighters, we ___ (not / escape).",
     "answers": [
      "wouldn't have escaped",
      "would not have escaped"
     ],
     "why": "*But for* — «если бы не»; пожар был вчера, значит, о прошлом: *wouldn't have escaped*.",
     "wrong": [
      {
       "a": [
        "won't escape",
        "will not escape"
       ],
       "why": "*won't escape* — о будущем. Пожар уже был: wouldn't have escaped."
      },
      {
       "a": [
        "wouldn't escape",
        "would not escape"
       ],
       "why": "*wouldn't escape* — о сейчас. Пожар был вчера: wouldn't have escaped."
      },
      {
       "a": [
        "wouldn't have escape"
       ],
       "why": "После *have* — 3-я форма: escaped."
      }
     ],
     "other": "Нужно: wouldn't have + V3.",
     "retry": {
      "q": "Last winter Tim fell through the ice. But for his dog's barking, nobody ___ (find) him.",
      "answers": [
       "would have found"
      ],
      "why": "*But for* — «если бы не»; всё случилось прошлой зимой: *would have found*.",
      "wrong": [
       {
        "a": [
         "will find"
        ],
        "why": "*will find* — о будущем. Это было прошлой зимой: would have found."
       },
       {
        "a": [
         "would find"
        ],
        "why": "*would find* — о сейчас. Это было прошлой зимой: would have found."
       },
       {
        "a": [
         "would have find",
         "would have founded"
        ],
        "why": "find — found — *found*: would have found."
       }
      ],
      "other": "Нужно: would have + V3."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Правила безопасности",
   "hint": "В части с if: *would* (или will) — вежливая просьба; *will* — раздражение, кто-то упорно так делает; *should* — «если вдруг», сомнение.",
   "items": [
    {
     "names": [
      "Mr Hill",
      "Amy"
     ],
     "scene": "Учитель проводит для класса инструктаж по пожарной безопасности.",
     "lines": [
      {
       "who": 0,
       "t": "Right, everyone. If you ___ follow me, I'll show you the fire exits.",
       "opts": [
        {
         "t": "would",
         "ok": true,
         "why": "Вежливая просьба — *would* в части с if: If you would follow me…"
        },
        {
         "t": "should",
         "why": "*should* после if — «если вдруг» (сомнение). А учитель вежливо просит: would."
        },
        {
         "t": "had",
         "why": "*If you had follow* — неверная форма. Вежливая просьба: If you would follow me."
        }
       ]
      },
      {
       "who": 1,
       "t": "Sir, what do we do if we ___ smoke in the building?",
       "opts": [
        {
         "t": "should see",
         "ok": true,
         "why": "«Если *вдруг* увидим дым» — маловероятно: *should see*."
        },
        {
         "t": "would see",
         "why": "*would* после if — вежливая просьба. А здесь «если вдруг»: should see."
        },
        {
         "t": "will see",
         "why": "*will* после if — просьба или раздражение. А здесь «если вдруг»: should see."
        }
       ]
      },
      {
       "who": 0,
       "t": "Leave the building at once and call 999. But don't worry, it's very unlikely."
      },
      {
       "who": 1,
       "t": "Ben keeps running on the stairs, sir!"
      },
      {
       "who": 0,
       "t": "Well, if he ___ run on the stairs, he'll fall one day!",
       "opts": [
        {
         "t": "will",
         "ok": true,
         "why": "Бен *упорно* бегает по лестнице — раздражение: *will*."
        },
        {
         "t": "should",
         "why": "*should* — «если вдруг». А Бен бегает постоянно, это раздражает: will."
        },
        {
         "t": "would",
         "why": "*would* после if — вежливая просьба. Здесь раздражение: will."
        }
       ]
      }
     ],
     "why": "would / will — вежливая просьба; will — раздражение; should — «если вдруг».",
     "retry": {
      "names": [
       "Mum",
       "Nick"
      ],
      "scene": "Мама возвращается из магазина с тяжёлыми сумками.",
      "lines": [
       {
        "who": 0,
        "t": "Nick, if you ___ help me with these bags, I'll make us some tea.",
        "opts": [
         {
          "t": "would",
          "ok": true,
          "why": "Вежливая просьба — *would* в части с if."
         },
         {
          "t": "should",
          "why": "*should* после if — «если вдруг» (сомнение). А мама вежливо просит: would."
         },
         {
          "t": "had",
          "why": "*If you had help* — неверная форма. Вежливая просьба: If you would help me."
         }
        ]
       },
       {
        "who": 1,
        "t": "Sure. Mum, what do I do if the smoke alarm ___ off at night?",
        "opts": [
         {
          "t": "should go",
          "ok": true,
          "why": "«Если *вдруг* сработает» — маловероятно: *should go*."
         },
         {
          "t": "would go",
          "why": "*would* после if — вежливая просьба. А здесь «если вдруг»: should go."
         },
         {
          "t": "will go",
          "why": "*will* после if — просьба или раздражение. А здесь «если вдруг»: should go."
         }
        ]
       },
       {
        "who": 0,
        "t": "Wake everyone up and get out of the house. But don't worry — I check it every month."
       },
       {
        "who": 1,
        "t": "Dad's left his keys in the front door again!"
       },
       {
        "who": 0,
        "t": "I know. If he ___ leave them there, someone will steal the car one day!",
        "opts": [
         {
          "t": "will",
          "ok": true,
          "why": "Папа *упорно* оставляет ключи — раздражение: *will*."
         },
         {
          "t": "should",
          "why": "*should* — «если вдруг». А папа делает так постоянно: will."
         },
         {
          "t": "would",
          "why": "*would* после if — вежливая просьба. Здесь раздражение: will."
         }
        ]
       }
      ],
      "why": "would / will — вежливая просьба; will — раздражение; should — «если вдруг»."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "provided / providing, as long as, on condition that — «только при условии, что». even if — «даже если».",
   "items": [
    {
     "q": "Какое предложение НЕ про условие «только если»?",
     "cards": [
      {
       "t": "You can stay even if you're noisy.",
       "ok": true,
       "why": "*even if* — «даже если»: можно остаться в любом случае. Это не условие «только если»."
      },
      {
       "t": "You can stay provided you're quiet.",
       "why": "*provided* — «при условии, что»."
      },
      {
       "t": "You can stay as long as you're quiet.",
       "why": "*as long as* — «при условии, что»."
      },
      {
       "t": "You can stay on condition that you're quiet.",
       "why": "*on condition that* — «с условием, что»."
      },
      {
       "t": "You can stay providing you're quiet.",
       "why": "*providing* — «при условии, что»."
      }
     ],
     "why": "provided, providing, as long as, on condition that — «только при условии»; even if — «даже если».",
     "retry": {
      "q": "Какое предложение НЕ про условие «только если»?",
      "cards": [
       {
        "t": "We'll go climbing even if the weather is bad.",
        "ok": true,
        "why": "*even if* — «даже если»: пойдём в любую погоду. Это не условие «только если»."
       },
       {
        "t": "We'll go climbing provided the weather is good.",
        "why": "*provided* — «при условии, что»."
       },
       {
        "t": "We'll go climbing as long as the weather is good.",
        "why": "*as long as* — «при условии, что»."
       },
       {
        "t": "We'll go climbing on condition that the weather is good.",
        "why": "*on condition that* — «с условием, что»."
       },
       {
        "t": "We'll go climbing providing the weather is good.",
        "why": "*providing* — «при условии, что»."
       }
      ],
      "why": "provided, providing, as long as, on condition that — «только при условии»; even if — «даже если»."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши предложение, смысл не меняется.",
   "hint": "if … not → *unless* (без not). «Если не сделаешь — …» → *otherwise*. «Если бы не было…» → *But for* + существительное.",
   "items": [
    {
     "src": "If you don't hurry, you'll miss the bus.",
     "task": "Начни с *Unless*.",
     "answers": [
      "Unless you hurry, you'll miss the bus.",
      "Unless you hurry, you will miss the bus."
     ],
     "why": "*Unless* = if not, поэтому don't убираем: Unless you hurry.",
     "wrong": [
      {
       "a": [
        "Unless you don't hurry, you'll miss the bus.",
        "Unless you don't hurry, you will miss the bus."
       ],
       "why": "*unless* уже значит «если не» — don't убираем: Unless you hurry."
      },
      {
       "a": [
        "Unless you will hurry, you'll miss the bus."
       ],
       "why": "После unless — Present, без will: Unless you hurry."
      }
     ],
     "other": "Схема: Unless you hurry, you'll miss the bus.",
     "retry": {
      "src": "If you don't wear a life jacket, you can't go on the boat.",
      "task": "Начни с *Unless*.",
      "answers": [
       "Unless you wear a life jacket, you can't go on the boat.",
       "Unless you wear a life jacket, you cannot go on the boat."
      ],
      "why": "*Unless* = if not, поэтому don't убираем: Unless you wear.",
      "wrong": [
       {
        "a": [
         "Unless you don't wear a life jacket, you can't go on the boat."
        ],
        "why": "*unless* уже значит «если не» — don't убираем: Unless you wear."
       },
       {
        "a": [
         "Unless you will wear a life jacket, you can't go on the boat."
        ],
        "why": "После unless — Present, без will: Unless you wear."
       }
      ],
      "other": "Схема: Unless you wear a life jacket, you can't go on the boat."
     }
    },
    {
     "src": "Hurry up. If you don't, you'll be late.",
     "task": "Сделай одно предложение с *otherwise*: Hurry up, …",
     "answers": [
      "Hurry up, otherwise you'll be late.",
      "Hurry up, otherwise you will be late.",
      "Hurry up, or else you'll be late.",
      "Hurry up, or else you will be late."
     ],
     "why": "«Поторопись, *иначе* опоздаешь» — Hurry up, *otherwise* you'll be late.",
     "wrong": [
      {
       "a": [
        "Hurry up, unless you'll be late.",
        "Hurry up, unless you will be late."
       ],
       "why": "*unless* — «если не», а нужно «иначе»: otherwise."
      },
      {
       "a": [
        "Hurry up, otherwise you are late."
       ],
       "why": "Опоздаешь — в будущем: otherwise you'll be late."
      }
     ],
     "other": "Схема: Hurry up, otherwise you'll be late.",
     "retry": {
      "src": "Take a torch. If you don't, you won't see anything in the cave.",
      "task": "Сделай одно предложение с *otherwise*: Take a torch, …",
      "answers": [
       "Take a torch, otherwise you won't see anything in the cave.",
       "Take a torch, otherwise you will not see anything in the cave.",
       "Take a torch, or else you won't see anything in the cave.",
       "Take a torch, or else you will not see anything in the cave."
      ],
      "why": "«Возьми фонарик, *иначе* ничего не увидишь» — Take a torch, *otherwise* you won't see…",
      "wrong": [
       {
        "a": [
         "Take a torch, unless you won't see anything in the cave."
        ],
        "why": "*unless* — «если не», а нужно «иначе»: otherwise."
       },
       {
        "a": [
         "Take a torch, otherwise you don't see anything in the cave."
        ],
        "why": "Не увидишь — в будущем: otherwise you won't see."
       }
      ],
      "other": "Схема: Take a torch, otherwise you won't see anything in the cave."
     }
    },
    {
     "src": "If the lifeguard hadn't been there, the boy would have drowned.",
     "task": "Начни с *But for*.",
     "answers": [
      "But for the lifeguard, the boy would have drowned."
     ],
     "why": "*But for* + существительное = «если бы не»: But for *the lifeguard*, …",
     "wrong": [
      {
       "a": [
        "But for the lifeguard hadn't been there, the boy would have drowned.",
        "But for the lifeguard had been there, the boy would have drowned."
       ],
       "why": "После *but for* — только существительное, без глагола: But for the lifeguard."
      },
      {
       "a": [
        "But for the lifeguard, the boy would drown."
       ],
       "why": "Это было в прошлом — would *have drowned*."
      }
     ],
     "other": "Схема: But for the lifeguard, the boy would have drowned.",
     "retry": {
      "src": "If the alarm hadn't gone off, the burglars would have stolen everything.",
      "task": "Начни с *But for*.",
      "answers": [
       "But for the alarm, the burglars would have stolen everything."
      ],
      "why": "*But for* + существительное = «если бы не»: But for *the alarm*, …",
      "wrong": [
       {
        "a": [
         "But for the alarm hadn't gone off, the burglars would have stolen everything.",
         "But for the alarm had gone off, the burglars would have stolen everything."
        ],
        "why": "После *but for* — только существительное, без глагола: But for the alarm."
       },
       {
        "a": [
         "But for the alarm, the burglars would steal everything."
        ],
        "why": "Это было в прошлом — would *have stolen*."
       }
      ],
      "other": "Схема: But for the alarm, the burglars would have stolen everything."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Мамины советы",
   "hint": "«Если не» — *unless*. «Иначе, а то» — *otherwise*. providing — «при условии, что», even if — «даже если».",
   "items": [
    {
     "task": "Нажми на все связки, которые значат «если не» или «иначе».",
     "text": "Mum always gives me safety tips. Don't talk to strangers unless I'm with you. Take your phone, otherwise I'll worry. You can stay out late providing you call me, and even if it's warm, take a coat. Never swim in the sea unless there's a lifeguard!",
     "ok": [
      10,
      17,
      42
     ],
     "notes": {
      "25": "*providing* — «при условии, что», а не «если не».",
      "30": "*even if* — «даже если», а не «если не»."
     },
     "why": "«Если не» — *unless* (два раза), «иначе» — *otherwise*.",
     "retry": {
      "task": "Нажми на все связки, которые значат «если не» или «иначе».",
      "text": "Our coach has strict rules. Nobody plays in the match unless they come to training. Drink lots of water, otherwise you'll feel ill. You can leave early providing you tell me, and even if it rains, we play. Don't use the gym unless an adult is there!",
      "ok": [
       10,
       19,
       42
      ],
      "notes": {
       "27": "*providing* — «при условии, что», а не «если не».",
       "32": "*even if* — «даже если», а не «если не»."
      },
      "why": "«Если не» — *unless* (два раза), «иначе» — *otherwise*."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Проверь смысл связки: «иначе» — otherwise, «если не» — unless. В части с if: should — «если вдруг», would / will — просьба.",
   "items": [
    {
     "s": "Wear gloves, unless you'll burn your hands.",
     "bad": 2,
     "fix": [
      "otherwise",
      "or"
     ],
     "why": "«Надень перчатки, *иначе* обожжёшь руки» — *otherwise*.",
     "wrong": [
      {
       "a": [
        "even if",
        "provided"
       ],
       "why": "Это связки условия, а здесь нужно «иначе»: otherwise."
      }
     ],
     "pick": {
      "3": "*you'll burn* — верно: о будущем. Ошибка в связке."
     },
     "retry": {
      "s": "Take some water with you, unless you'll get thirsty.",
      "bad": 5,
      "fix": [
       "otherwise",
       "or"
      ],
      "why": "«Возьми воды, *иначе* захочешь пить» — *otherwise*.",
      "wrong": [
       {
        "a": [
         "even if",
         "provided"
        ],
        "why": "Это связки условия, а здесь нужно «иначе»: otherwise."
       }
      ],
      "pick": {
       "6": "*you'll get* — верно: о будущем. Ошибка в связке."
      }
     }
    },
    {
     "s": "If you would see a fire, call 999.",
     "bad": 2,
     "fix": [
      "should"
     ],
     "why": "«Если *вдруг* увидишь пожар» — сомнение: *should*.",
     "wrong": [
      {
       "a": [
        "will"
       ],
       "why": "*will* после if — просьба или раздражение. А здесь «если вдруг»: should."
      }
     ],
     "pick": {
      "6": "*call 999* — верно: это совет. Ошибка в части с if."
     },
     "retry": {
      "s": "If anyone would feel ill on the trip, tell a teacher.",
      "bad": 2,
      "fix": [
       "should"
      ],
      "why": "«Если *вдруг* кому-то станет плохо» — сомнение: *should*.",
      "wrong": [
       {
        "a": [
         "will"
        ],
        "why": "*will* после if — просьба или раздражение. А здесь «если вдруг»: should."
       }
      ],
      "pick": {
       "8": "*tell a teacher* — верно: это совет. Ошибка в части с if."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "unless — без второго not; после связок о будущем — Present без will; but for + существительное; otherwise / or else — «иначе».",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "You won't get wet as long as you take an umbrella.",
       "ok": true,
       "why": "Всё верно: as long as + Present.",
       "brief": "as long as + Present."
      },
      {
       "s": "Unless you don't wear a helmet, you can't ride the bike.",
       "ok": false,
       "why": "*unless* уже значит «если не»: Unless you *wear* a helmet.",
       "brief": "Без don't: Unless you wear."
      },
      {
       "s": "Supposing you saw a bear, what would you do?",
       "ok": true,
       "why": "Всё верно: supposing + Past — воображаемая ситуация.",
       "brief": "supposing — «предположим»."
      },
      {
       "s": "Take a torch, otherwise you won't see anything.",
       "ok": true,
       "why": "Всё верно: otherwise — «иначе».",
       "brief": "otherwise — «иначе»."
      },
      {
       "s": "I'll help you provided you will help me too.",
       "ok": false,
       "why": "После *provided* — Present, без will: provided you *help* me.",
       "brief": "Без will: provided you help."
      },
      {
       "s": "But for the firefighters, the house would have burnt down.",
       "ok": true,
       "why": "Всё верно: but for + существительное, would have + V3.",
       "brief": "but for + сущ."
      }
     ],
     "why": "unless — без not; после связок — Present; but for + существительное.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "You can stay up late as long as you're quiet.",
        "ok": true,
        "why": "Всё верно: as long as + Present.",
        "brief": "as long as + Present."
       },
       {
        "s": "Unless you don't call me, I'll worry.",
        "ok": false,
        "why": "*unless* уже значит «если не»: Unless you *call* me, I'll worry.",
        "brief": "Без don't: Unless you call."
       },
       {
        "s": "What if it rains tomorrow?",
        "ok": true,
        "why": "Всё верно: what if + Present — «а что, если…?».",
        "brief": "what if — «а что, если»."
       },
       {
        "s": "Hurry up, or else we'll be late.",
        "ok": true,
        "why": "Всё верно: or else — «а то, иначе».",
        "brief": "or else — «иначе»."
       },
       {
        "s": "We'll go sailing on condition that the wind will drop.",
        "ok": false,
        "why": "После *on condition that* — Present, без will: the wind *drops*.",
        "brief": "Без will: the wind drops."
       },
       {
        "s": "But for your help, I would never have found the way.",
        "ok": true,
        "why": "Всё верно: but for + существительное, would have + V3.",
        "brief": "but for + сущ."
       }
      ],
      "why": "unless — без not; после связок — Present; but for + существительное."
     }
    }
   ]
  }
 ]
};
