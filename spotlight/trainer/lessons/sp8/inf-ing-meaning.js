/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-inf-ing-meaning",
 "grade": 8,
 "group": "10+",
 "module": "Module 5 · Global Issues",
 "topic": "Infinitive / -ing form",
 "title": "to или -ing: remember, forget, stop, try, regret",
 "memo": {
  "rule": "После {p:remember, forget, stop, try, regret} может стоять и {b:to + глагол}, и {o:-ing} — но смысл будет *разный*.",
  "table": {
   "head": [
    "",
    "{b:+ to}",
    "{o:+ -ing}"
   ],
   "rows": [
    [
     "{p:remember}",
     "не забыть сделать",
     "помнить, что делал"
    ],
    [
     "{p:forget}",
     "забыть сделать",
     "never forget — не забыть, как делал"
    ],
    [
     "{p:stop}",
     "остановиться, чтобы…",
     "перестать"
    ],
    [
     "{p:try}",
     "стараться (трудно)",
     "попробовать способ"
    ],
    [
     "{p:regret}",
     "с сожалением сообщить",
     "жалеть, что сделал"
    ]
   ]
  },
  "tables": [
   {
    "title": "Примеры",
    "head": [
     "",
     "{b:+ to}",
     "{o:+ -ing}"
    ],
    "rows": [
     [
      "{p:remember}",
      "Remember {b:to lock} the door.\nНе забудь запереть дверь.",
      "I remember {o:locking} it.\nЯ помню, что запер её."
     ],
     [
      "{p:forget}",
      "I forgot {b:to call} Ann.\nЯ забыл позвонить Ане.",
      "I'll never forget {o:seeing} the volcano.\nНе забуду, как увидел вулкан."
     ],
     [
      "{p:stop}",
      "We stopped {b:to buy} water.\nМы остановились купить воды.",
      "Stop {o:talking}!\nПерестаньте болтать!"
     ],
     [
      "{p:try}",
      "I tried {b:to open} the jar.\nЯ пытался открыть банку.",
      "Try {o:using} a knife.\nПопробуй ножом."
     ],
     [
      "{p:regret}",
      "We regret {b:to tell} you…\nС сожалением сообщаем…",
      "I regret {o:shouting}.\nЖалею, что накричал."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Don't forget locking the door!",
    "good": "Don't forget to lock the door!",
    "why": "Дело ещё *нужно сделать* — *to*."
   },
   {
    "bad": "We stopped to talk when the teacher came in.",
    "good": "We stopped talking when the teacher came in.",
    "why": "Перестали разговаривать — *stop -ing*."
   },
   {
    "bad": "I remember to meet him last year.",
    "good": "I remember meeting him last year.",
    "why": "Помню то, что *уже было*, — *-ing*."
   }
  ],
  "remember": "{p:remember, forget, regret}: {o:-ing} — смотрим *назад*, это уже было; {b:to} — дело *впереди* (или сообщаем сейчас).",
  "note": "*stop to* — это цель: остановиться, *чтобы* что-то сделать. *try -ing* — «а попробуй так»: совет, способ.",
  "examples": [
   {
    "en": "Remember to take a torch — the lights may go out.",
    "ru": "Не забудь взять фонарик — может погаснуть свет."
   },
   {
    "en": "I'll never forget seeing the tornado.",
    "ru": "Никогда не забуду, как увидел торнадо."
   },
   {
    "en": "We stopped to help an old man.",
    "ru": "Мы остановились, чтобы помочь пожилому мужчине."
   },
   {
    "en": "He regrets wasting so much water.",
    "ru": "Он жалеет, что тратил так много воды."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Было или нужно сделать?",
   "say": "Разложи предложения по смыслу.",
   "hint": "*-ing* — смотрим назад: это уже было. *to* — дело, которое нужно сделать (или нужно было).",
   "items": [
    {
     "cols": [
      "Помню / не забуду, как делал",
      "(Не) забыть сделать"
     ],
     "why": "*remember / never forget + -ing* — память о том, что было. *remember / forget + to* — дело, которое нужно было или нужно сделать.",
     "cards": [
      {
       "t": "I remember visiting this museum.",
       "c": 0,
       "why": "*remember visiting* — помню, как был в музее: это уже было."
      },
      {
       "t": "I'll never forget seeing the eruption.",
       "c": 0,
       "why": "*never forget seeing* — не забуду, как видел извержение."
      },
      {
       "t": "She remembers living in a small village.",
       "c": 0,
       "why": "*remembers living* — помнит, как жила в деревне."
      },
      {
       "t": "Remember to buy some bread.",
       "c": 1,
       "why": "*Remember to buy* — не забудь купить: дело впереди."
      },
      {
       "t": "Don't forget to feed the cat.",
       "c": 1,
       "why": "*forget to feed* — не забудь покормить: дело впереди."
      },
      {
       "t": "I forgot to switch off the light.",
       "c": 1,
       "why": "*forgot to switch off* — забыл выключить: нужно было сделать, а не сделал."
      }
     ],
     "retry": {
      "cols": [
       "Помню / не забуду, как делал",
       "(Не) забыть сделать"
      ],
      "why": "*remember / never forget + -ing* — память о том, что было. *remember / forget + to* — дело, которое нужно было или нужно сделать.",
      "cards": [
       {
        "t": "I remember swimming here as a child.",
        "c": 0,
        "why": "*remember swimming* — помню, как плавал в детстве."
       },
       {
        "t": "We'll never forget sleeping in a tent in the snow.",
        "c": 0,
        "why": "*never forget sleeping* — не забудем, как спали в палатке."
       },
       {
        "t": "Do you remember meeting Tom?",
        "c": 0,
        "why": "*remember meeting* — помнишь, как познакомился с Томом?"
       },
       {
        "t": "Did you remember to close the window?",
        "c": 1,
        "why": "*remember to close* — ты не забыл закрыть окно? Дело, которое нужно было сделать."
       },
       {
        "t": "Don't forget to call Grandma.",
        "c": 1,
        "why": "*forget to call* — не забудь позвонить: дело впереди."
       },
       {
        "t": "He forgot to bring his umbrella.",
        "c": 1,
        "why": "*forgot to bring* — забыл взять: нужно было, а не сделал."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "stop и try",
   "hint": "*stop to* — остановиться, чтобы…; *stop -ing* — перестать. *try to* — стараться (трудно); *try -ing* — попробовать способ.",
   "items": [
    {
     "q": "We were tired, so we stopped ___ a rest.",
     "opts": [
      {
       "t": "to have",
       "ok": true,
       "why": "Устали и остановились, *чтобы* отдохнуть: *stopped to have* a rest."
      },
      {
       "t": "having",
       "why": "*stopped having a rest* — «перестали отдыхать». А они устали и остановились, чтобы отдохнуть: *to have*."
      }
     ],
     "retry": {
      "q": "On the way home, Dad stopped ___ some petrol.",
      "opts": [
       {
        "t": "to buy",
        "ok": true,
        "why": "Остановился, *чтобы* купить бензин: *stopped to buy*."
       },
       {
        "t": "buying",
        "why": "*stopped buying* — «перестал покупать». А папа остановился, чтобы купить: *to buy*."
       }
      ]
     }
    },
    {
     "q": "Please stop ___! I'm trying to sleep.",
     "opts": [
      {
       "t": "talking",
       "ok": true,
       "why": "Перестань разговаривать: *stop talking*."
      },
      {
       "t": "to talk",
       "why": "*stop to talk* — «остановиться, чтобы поговорить». А просят замолчать: *stop talking*."
      }
     ],
     "retry": {
      "q": "My grandad stopped ___ ten years ago, and now he feels much better.",
      "opts": [
       {
        "t": "smoking",
        "ok": true,
        "why": "Бросил курить: *stopped smoking*."
       },
       {
        "t": "to smoke",
        "why": "*stopped to smoke* — «остановился, чтобы покурить». А он бросил курить: *smoking*."
       }
      ]
     }
    },
    {
     "q": "I tried ___ the bus, but I was too late.",
     "opts": [
      {
       "t": "to catch",
       "ok": true,
       "why": "Старался успеть, но не смог: *tried to catch*."
      },
      {
       "t": "catching",
       "why": "*try catching* — «попробовать способ». А здесь человек старался успеть на автобус, но опоздал: *to catch*."
      }
     ],
     "retry": {
      "q": "If you can't sleep, try ___ some warm milk.",
      "opts": [
       {
        "t": "drinking",
        "ok": true,
        "why": "Совет попробовать способ: *try drinking*."
       },
       {
        "t": "to drink",
        "why": "*try to drink* — «стараться выпить» (будто это трудно). А здесь совет попробовать способ: *drinking*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что это значит?",
   "say": "Соедини выражение и перевод.",
   "hint": "*remember / forget to* — (не) забыть сделать; *remember / never forget -ing* — помнить, как делал. *stop to* — остановиться, чтобы…; *stop -ing* — перестать. *try to* — стараться; *try -ing* — попробовать способ. *regret to* — с сожалением сообщить; *regret -ing* — жалеть, что сделал.",
   "items": [
    {
     "pairs": [
      {
       "l": "remember to do",
       "r": "не забыть сделать",
       "why": "*remember to* — дело впереди: не забыть сделать."
      },
      {
       "l": "remember doing",
       "r": "помнить, что сделал",
       "why": "*remember -ing* — это уже было: помнить, что сделал."
      },
      {
       "l": "stop to do",
       "r": "остановиться, чтобы сделать",
       "why": "*stop to* — цель: остановиться, чтобы…"
      },
      {
       "l": "stop doing",
       "r": "перестать делать",
       "why": "*stop -ing* — перестать."
      },
      {
       "l": "try to do",
       "r": "стараться сделать",
       "why": "*try to* — стараться, когда трудно."
      },
      {
       "l": "try doing",
       "r": "попробовать способ",
       "why": "*try -ing* — попробовать способ: вдруг поможет."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "forget to do",
        "r": "забыть сделать",
        "why": "*forget to* — не сделал, потому что забыл."
       },
       {
        "l": "never forget doing",
        "r": "никогда не забыть, как делал",
        "why": "*never forget -ing* — память о том, что было."
       },
       {
        "l": "regret to say",
        "r": "с сожалением сообщить",
        "why": "*regret to* — с сожалением сообщаем сейчас."
       },
       {
        "l": "regret saying",
        "r": "жалеть, что сказал",
        "why": "*regret -ing* — жалеть о том, что уже сделал."
       },
       {
        "l": "stop doing",
        "r": "перестать делать",
        "why": "*stop -ing* — перестать."
       },
       {
        "l": "stop to do",
        "r": "остановиться, чтобы сделать",
        "why": "*stop to* — цель: остановиться, чтобы…"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "to или -ing?",
   "say": "Поставь глагол из скобок в нужную форму.",
   "hint": "*remember to* — не забыть сделать; *remember -ing* — помнить, что делал. *regret -ing* — жалеть, что сделал; *regret to* — с сожалением сообщить.",
   "items": [
    {
     "q": "Did you remember ___ (lock) the back door?",
     "answers": [
      "to lock"
     ],
     "why": "Ты не забыл запереть? Дело, которое нужно было сделать: *to lock*.",
     "wrong": [
      {
       "a": [
        "locking"
       ],
       "why": "*remember locking* — «помнить, как запирал». А спрашивают, не забыл ли ты это сделать: *to lock*."
      }
     ],
     "other": "Подумай: это уже было (-ing) или дело впереди / сообщаем сейчас (to)?",
     "retry": {
      "q": "Please remember ___ (turn) off the lights when you leave.",
      "answers": [
       "to turn"
      ],
      "why": "Не забудь выключить — дело впереди: *to turn*.",
      "wrong": [
       {
        "a": [
         "turning"
        ],
        "why": "*remember turning* — «помнить, как выключал». А просят не забыть сделать: *to turn*."
       }
      ],
      "other": "Подумай: это уже было (-ing) или дело впереди / сообщаем сейчас (to)?"
     }
    },
    {
     "q": "I clearly remember ___ (put) my keys on the table.",
     "answers": [
      "putting"
     ],
     "why": "Помню, как клал ключи, — это уже было: *putting*.",
     "wrong": [
      {
       "a": [
        "to put"
       ],
       "why": "*remember to put* — «не забыть положить». А здесь человек помнит, что уже положил ключи: *putting*."
      }
     ],
     "other": "Подумай: это уже было (-ing) или дело впереди / сообщаем сейчас (to)?",
     "retry": {
      "q": "I remember ___ (see) this film when I was little.",
      "answers": [
       "seeing"
      ],
      "why": "Помню, как смотрел, — это уже было: *seeing*.",
      "wrong": [
       {
        "a": [
         "to see"
        ],
        "why": "*remember to see* — «не забыть посмотреть». А это было в детстве: *seeing*."
       }
      ],
      "other": "Подумай: это уже было (-ing) или дело впереди / сообщаем сейчас (to)?"
     }
    },
    {
     "q": "I really regret ___ (shout) at my sister.",
     "answers": [
      "shouting"
     ],
     "why": "Жалею, что накричал, — это уже было: *shouting*.",
     "wrong": [
      {
       "a": [
        "to shout"
       ],
       "why": "*regret to* — «с сожалением сообщить». Жалеть о сделанном — *shouting*."
      }
     ],
     "other": "Подумай: это уже было (-ing) или дело впереди / сообщаем сейчас (to)?",
     "retry": {
      "q": "Tom regrets ___ (eat) so much cake.",
      "answers": [
       "eating"
      ],
      "why": "Жалеет, что съел, — это уже было: *eating*.",
      "wrong": [
       {
        "a": [
         "to eat"
        ],
        "why": "*regret to* — «с сожалением сообщить». Жалеть о сделанном — *eating*."
       }
      ],
      "other": "Подумай: это уже было (-ing) или дело впереди / сообщаем сейчас (to)?"
     }
    },
    {
     "q": "We regret ___ (inform) you that the flight has been cancelled.",
     "answers": [
      "to inform"
     ],
     "why": "С сожалением *сообщаем* — *regret to inform*.",
     "wrong": [
      {
       "a": [
        "informing"
       ],
       "why": "*regret informing* — «жалеем, что сообщили». А тут с сожалением сообщают новость: *to inform*."
      }
     ],
     "other": "Подумай: это уже было (-ing) или дело впереди / сообщаем сейчас (to)?",
     "retry": {
      "q": "We regret ___ (tell) you that the concert has been cancelled.",
      "answers": [
       "to tell"
      ],
      "why": "С сожалением *сообщаем* — *regret to tell*.",
      "wrong": [
       {
        "a": [
         "telling"
        ],
        "why": "*regret telling* — «жалеем, что рассказали». А тут с сожалением сообщают новость: *to tell*."
       }
      ],
      "other": "Подумай: это уже было (-ing) или дело впереди / сообщаем сейчас (to)?"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В поход!",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "*remember / forget to* — (не) забыть сделать; *remember / never forget -ing* — помнить, как делал. *stop to* — остановиться, чтобы…; *stop -ing* — перестать. *try to* — стараться; *try -ing* — попробовать способ. *regret to* — с сожалением сообщить; *regret -ing* — жалеть, что сделал.",
   "items": [
    {
     "names": [
      "Holly",
      "Jake"
     ],
     "scene": "Холли и Джейк едут в поход с палаткой.",
     "lines": [
      {
       "who": 0,
       "t": "Jake, did you remember ___ the tent?",
       "opts": [
        {
         "t": "to pack",
         "ok": true,
         "why": "Не забыл взять? Дело, которое нужно было сделать: *to pack*."
        },
        {
         "t": "packing",
         "why": "*remember packing* — «помнить, как упаковывал». А Холли спрашивает, не забыл ли он: *to pack*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes! I remember ___ it in the car this morning.",
       "opts": [
        {
         "t": "putting",
         "ok": true,
         "why": "Помню, как положил, — это уже было: *putting*."
        },
        {
         "t": "to put",
         "why": "*remember to put* — «не забыть положить». А он уже положил утром: *putting*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Good. Oh no, I forgot ___ the matches!",
       "opts": [
        {
         "t": "to bring",
         "ok": true,
         "why": "Забыла взять — не сделала: *forgot to bring*."
        },
        {
         "t": "bringing",
         "why": "*forget bringing* — «забыть, как брала». А она просто не взяла спички: *to bring*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Never mind. We can stop ___ some at the shop in the village.",
       "opts": [
        {
         "t": "to buy",
         "ok": true,
         "why": "Остановимся, *чтобы* купить: *stop to buy*."
        },
        {
         "t": "buying",
         "why": "*stop buying* — «перестать покупать». А они остановятся, чтобы купить: *to buy*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK. And please stop ___ about the rain — it's only a few drops!",
       "opts": [
        {
         "t": "worrying",
         "ok": true,
         "why": "Перестань волноваться: *stop worrying*."
        },
        {
         "t": "to worry",
         "why": "*stop to worry* — «остановиться, чтобы поволноваться». А просят перестать: *worrying*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Fine. And if the fire won't start, we can try ___ dry leaves.",
       "opts": [
        {
         "t": "using",
         "ok": true,
         "why": "Попробовать способ: *try using*."
        },
        {
         "t": "to use",
         "why": "*try to use* — «стараться использовать», будто это трудно. А тут предлагают способ: *using*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Good idea!"
      }
     ],
     "why": "remember / forget *to* — дело нужно сделать; remember *-ing* — уже было; stop *to* — чтобы; stop *-ing* — перестать; try *-ing* — попробовать способ.",
     "retry": {
      "names": [
       "Sophie",
       "Mark"
      ],
      "scene": "Марк рассказывает Софи о неудачной контрольной.",
      "lines": [
       {
        "who": 0,
        "t": "How was the maths test?"
       },
       {
        "who": 1,
        "t": "Terrible. I regret ___ to bed so late.",
        "opts": [
         {
          "t": "going",
          "ok": true,
          "why": "Жалеет о том, что уже сделал: *regret going*."
         },
         {
          "t": "to go",
          "why": "*regret to* — «с сожалением сообщить». Жалеть о сделанном — *going*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did you remember ___ your calculator?",
        "opts": [
         {
          "t": "to take",
          "ok": true,
          "why": "Не забыл взять? Дело, которое нужно было сделать: *to take*."
         },
         {
          "t": "taking",
          "why": "*remember taking* — «помнить, как брал». А Софи спрашивает, не забыл ли он: *to take*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No! I tried ___ the sums in my head, but it was really hard.",
        "opts": [
         {
          "t": "to do",
          "ok": true,
          "why": "Старался, но было трудно: *tried to do*."
         },
         {
          "t": "doing",
          "why": "*try doing* — «попробовать способ». А он старался изо всех сил: *to do*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Next time, try ___ an alarm on your phone the night before.",
        "opts": [
         {
          "t": "setting",
          "ok": true,
          "why": "Совет попробовать способ: *try setting*."
         },
         {
          "t": "to set",
          "why": "*try to set* — «стараться поставить», будто это трудно. А это совет, способ: *setting*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Good idea. I'll never forget ___ my teacher's face when she saw my answers!",
        "opts": [
         {
          "t": "seeing",
          "ok": true,
          "why": "Не забуду, как видел, — это уже было: *never forget seeing*."
         },
         {
          "t": "to see",
          "why": "*forget to see* — «забыть посмотреть». А он помнит, что видел: *seeing*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh dear! Let's stop ___ about it and go for a walk.",
        "opts": [
         {
          "t": "talking",
          "ok": true,
          "why": "Перестанем говорить: *stop talking*."
         },
         {
          "t": "to talk",
          "why": "*stop to talk* — «остановиться, чтобы поговорить». А предлагают перестать: *talking*."
         }
        ]
       }
      ],
      "why": "regret *-ing* — жалеть о сделанном; remember *to* — не забыть сделать; try *to* — стараться; try *-ing* — способ; never forget *-ing* — уже было; stop *-ing* — перестать."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Напиши всё предложение целиком.",
   "hint": "*remember / forget to* — (не) забыть сделать; *remember / never forget -ing* — помнить, как делал. *stop to* — остановиться, чтобы…; *stop -ing* — перестать. *try to* — стараться; *try -ing* — попробовать способ. *regret to* — с сожалением сообщить; *regret -ing* — жалеть, что сделал.",
   "items": [
    {
     "src": "Don't forget: lock the door!",
     "task": "Начни так: Remember …",
     "answers": [
      "Remember to lock the door!"
     ],
     "why": "Не забудь сделать — *Remember to lock* the door!",
     "wrong": [
      {
       "a": [
        "Remember locking the door!"
       ],
       "why": "*remember locking* — «помнить, как запирал». Не забыть сделать — *to lock*."
      }
     ],
     "other": "Remember to + глагол …",
     "retry": {
      "src": "Don't forget: water the plants!",
      "task": "Начни так: Remember …",
      "answers": [
       "Remember to water the plants!"
      ],
      "why": "Не забудь сделать — *Remember to water* the plants!",
      "wrong": [
       {
        "a": [
         "Remember watering the plants!"
        ],
        "why": "*remember watering* — «помнить, как поливал». Не забыть сделать — *to water*."
       }
      ],
      "other": "Remember to + глагол …"
     }
    },
    {
     "src": "I'm sorry that I told him the secret.",
     "task": "Начни так: I regret …",
     "answers": [
      "I regret telling him the secret.",
      "I regret having told him the secret."
     ],
     "why": "Жалею о том, что уже сделал: *I regret telling* him the secret.",
     "wrong": [
      {
       "a": [
        "I regret to tell him the secret."
       ],
       "why": "*regret to tell* — «с сожалением сообщаю». Жалеть о сделанном — *telling*."
      }
     ],
     "other": "I regret + -ing …",
     "retry": {
      "src": "I'm sorry that I lost your book.",
      "task": "Начни так: I regret …",
      "answers": [
       "I regret losing your book.",
       "I regret having lost your book."
      ],
      "why": "Жалею о том, что уже сделал: *I regret losing* your book.",
      "wrong": [
       {
        "a": [
         "I regret to lose your book."
        ],
        "why": "*regret to* — «с сожалением сообщаю». Жалеть о сделанном — *losing*."
       }
      ],
      "other": "I regret + -ing …"
     }
    },
    {
     "src": "He played computer games every day. Now he doesn't play them.",
     "task": "Начни так: He stopped …",
     "answers": [
      "He stopped playing computer games.",
      "He stopped playing them."
     ],
     "why": "Раньше играл, теперь перестал: *He stopped playing* computer games.",
     "wrong": [
      {
       "a": [
        "He stopped to play computer games."
       ],
       "why": "*stopped to play* — «остановился, чтобы поиграть». Перестал — *playing*."
      }
     ],
     "other": "He stopped + -ing …",
     "retry": {
      "src": "She ate meat. Now she doesn't eat it.",
      "task": "Начни так: She stopped …",
      "answers": [
       "She stopped eating meat.",
       "She stopped eating it."
      ],
      "why": "Раньше ела, теперь перестала: *She stopped eating* meat.",
      "wrong": [
       {
        "a": [
         "She stopped to eat meat."
        ],
        "why": "*stopped to eat* — «остановилась, чтобы поесть». Перестала — *eating*."
       }
      ],
      "other": "She stopped + -ing …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*stop -ing* — перестать, *stop to* — остановиться, чтобы… *remember -ing* — помнить, что было, *remember to* — не забыть сделать.",
   "items": [
    {
     "q": "Где stop значит не «перестать»?",
     "cards": [
      {
       "t": "Stop talking!",
       "why": "*Stop talking* — «перестаньте разговаривать»."
      },
      {
       "t": "He stopped smoking.",
       "why": "*stopped smoking* — «бросил курить, перестал»."
      },
      {
       "t": "We stopped to rest.",
       "ok": true,
       "why": "*stopped to rest* — «остановились, *чтобы* отдохнуть». Это не «перестать»."
      },
      {
       "t": "Stop crying, please.",
       "why": "*Stop crying* — «перестань плакать»."
      },
      {
       "t": "They stopped laughing.",
       "why": "*stopped laughing* — «перестали смеяться»."
      }
     ],
     "why": "Лишнее — *We stopped to rest*: stop + to — «остановиться, чтобы…». В остальных stop + -ing — «перестать».",
     "retry": {
      "q": "Где remember значит не «помнить, что было»?",
      "cards": [
       {
        "t": "I remember meeting her.",
        "why": "*remember meeting* — «помню, как познакомился»."
       },
       {
        "t": "Remember to call me.",
        "ok": true,
        "why": "*Remember to call* — «не забудь позвонить»: дело впереди."
       },
       {
        "t": "I remember living there.",
        "why": "*remember living* — «помню, как жил там»."
       },
       {
        "t": "She remembers falling off her bike.",
        "why": "*remembers falling* — «помнит, как упала»."
       },
       {
        "t": "Do you remember seeing it?",
        "why": "*remember seeing* — «помнишь, как видел?»"
       }
      ],
      "why": "Лишнее — *Remember to call me*: remember + to — «не забыть сделать». В остальных remember + -ing — «помнить, что было»."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и напиши, как правильно.",
   "hint": "*remember / forget to* — (не) забыть сделать; *remember / never forget -ing* — помнить, как делал. *stop to* — остановиться, чтобы…; *stop -ing* — перестать. *try to* — стараться; *try -ing* — попробовать способ. *regret to* — с сожалением сообщить; *regret -ing* — жалеть, что сделал.",
   "items": [
    {
     "s": "Don't forget buying some milk on the way home.",
     "bad": 2,
     "fix": [
      "to buy"
     ],
     "why": "Не забудь купить — дело впереди: Don't forget *to buy* some milk.",
     "wrong": [
      {
       "a": [
        "buy"
       ],
       "why": "Без to нельзя: forget *to buy*."
      }
     ],
     "pick": {
      "1": "*forget* на месте. Ошибка в следующем слове."
     },
     "retry": {
      "s": "Remember switching off your phone in the cinema.",
      "bad": 1,
      "fix": [
       "to switch"
      ],
      "why": "Не забудь выключить — дело впереди: Remember *to switch* off your phone.",
      "wrong": [
       {
        "a": [
         "switch"
        ],
        "why": "Без to нельзя: Remember *to switch* off."
       }
      ],
      "pick": {
       "0": "*Remember* на месте. Ошибка в следующем слове."
      }
     }
    },
    {
     "s": "We were thirsty, so we stopped buying some water.",
     "bad": 6,
     "fix": [
      "to buy"
     ],
     "why": "Хотели пить и остановились, *чтобы* купить воды: stopped *to buy*.",
     "wrong": [
      {
       "a": [
        "buy"
       ],
       "why": "Без to нельзя: stopped *to buy*."
      }
     ],
     "pick": {
      "5": "*stopped* на месте. Ошибка в следующем слове."
     },
     "retry": {
      "s": "Dad was tired, so he stopped having a rest.",
      "bad": 6,
      "fix": [
       "to have"
      ],
      "why": "Устал и остановился, *чтобы* отдохнуть: stopped *to have* a rest.",
      "wrong": [
       {
        "a": [
         "have"
        ],
        "why": "Без to нельзя: stopped *to have*."
       }
      ],
      "pick": {
       "5": "*stopped* на месте. Ошибка в следующем слове."
      }
     }
    },
    {
     "s": "We regret informing you that the museum is closed today.",
     "bad": 2,
     "fix": [
      "to inform"
     ],
     "why": "С сожалением *сообщаем* — We regret *to inform* you…",
     "wrong": [
      {
       "a": [
        "inform"
       ],
       "why": "Без to нельзя: regret *to inform*."
      }
     ],
     "pick": {
      "1": "*regret* на месте. Ошибка в следующем слове."
     },
     "retry": {
      "s": "We regret telling you that the trip has been cancelled.",
      "bad": 2,
      "fix": [
       "to tell"
      ],
      "why": "С сожалением *сообщаем* — We regret *to tell* you…",
      "wrong": [
       {
        "a": [
         "tell"
        ],
        "why": "Без to нельзя: regret *to tell*."
       }
      ],
      "pick": {
       "1": "*regret* на месте. Ошибка в следующем слове."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "*remember / forget to* — (не) забыть сделать; *remember / never forget -ing* — помнить, как делал. *stop to* — остановиться, чтобы…; *stop -ing* — перестать. *try to* — стараться; *try -ing* — попробовать способ. *regret to* — с сожалением сообщить; *regret -ing* — жалеть, что сделал.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Remember to take your keys!",
       "ok": true,
       "why": "Всё верно: не забудь взять — *to take*.",
       "brief": "Дело впереди — to."
      },
      {
       "s": "I remember to visit Paris when I was six.",
       "ok": false,
       "why": "Это уже было: I remember *visiting* Paris when I was six.",
       "brief": "Было — -ing."
      },
      {
       "s": "Stop shouting, please!",
       "ok": true,
       "why": "Всё верно: перестань кричать — *stop shouting*.",
       "brief": "Перестать — -ing."
      },
      {
       "s": "He tried to climb the wall, but it was too high.",
       "ok": true,
       "why": "Всё верно: старался, но не смог — *tried to climb*.",
       "brief": "Стараться — to."
      },
      {
       "s": "I regret to eat all those sweets.",
       "ok": false,
       "why": "Жалею о сделанном: I regret *eating* all those sweets.",
       "brief": "Жалеть о сделанном — -ing."
      }
     ],
     "why": "Смотри на смысл: -ing — уже было / перестать / способ; to — дело впереди / чтобы / стараться / сообщить.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Don't forget to text me.",
        "ok": true,
        "why": "Всё верно: не забудь написать — *to text*.",
        "brief": "Дело впереди — to."
       },
       {
        "s": "I'll never forget to swim with dolphins last summer.",
        "ok": false,
        "why": "Это уже было: I'll never forget *swimming* with dolphins.",
        "brief": "Было — -ing."
       },
       {
        "s": "We stopped to look at the map.",
        "ok": true,
        "why": "Всё верно: остановились, чтобы посмотреть, — *to look*.",
        "brief": "Чтобы — to."
       },
       {
        "s": "If your computer freezes, try restarting it.",
        "ok": true,
        "why": "Всё верно: совет, способ — *try restarting*.",
        "brief": "Способ — -ing."
       },
       {
        "s": "She regrets to lend him her bike.",
        "ok": false,
        "why": "Жалеет о сделанном: She regrets *lending* him her bike.",
        "brief": "Жалеть о сделанном — -ing."
       }
      ],
      "why": "Смотри на смысл: -ing — уже было / перестать / способ; to — дело впереди / чтобы / стараться / сообщить."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "*remember / forget to* — (не) забыть сделать; *remember / never forget -ing* — помнить, как делал. *stop to* — остановиться, чтобы…; *stop -ing* — перестать. *try to* — стараться; *try -ing* — попробовать способ. *regret to* — с сожалением сообщить; *regret -ing* — жалеть, что сделал.",
   "items": [
    {
     "ru": "Я помню, как смотрел этот фильм.",
     "words": [
      "I",
      "remember",
      "watching",
      "this",
      "film"
     ],
     "extra": [
      "to"
     ],
     "answer": "I remember watching this film.",
     "why": "Помню то, что было: I remember *watching* this film.",
     "extraWhy": {
      "to": "*remember to watch* — «не забыть посмотреть». А это уже было: *watching*, без to."
     },
     "other": "I remember + -ing …",
     "retry": {
      "ru": "Не забудь закрыть окно.",
      "words": [
       "Don't",
       "forget",
       "to",
       "close",
       "the",
       "window"
      ],
      "extra": [
       "closing"
      ],
      "answer": "Don't forget to close the window.",
      "why": "Дело впереди: Don't forget *to close* the window.",
      "extraWhy": {
       "closing": "Не забыть сделать — *to close*, не closing."
      },
      "other": "Don't forget + to + глагол …"
     }
    },
    {
     "ru": "Мы остановились, чтобы сфотографировать водопад.",
     "words": [
      "We",
      "stopped",
      "to",
      "take",
      "a",
      "photo",
      "of",
      "the",
      "waterfall"
     ],
     "extra": [
      "taking"
     ],
     "answer": "We stopped to take a photo of the waterfall.",
     "why": "Остановились, *чтобы*: We stopped *to take* a photo of the waterfall.",
     "extraWhy": {
      "taking": "*stopped taking* — «перестали фотографировать». Остановились, чтобы, — *to take*."
     },
     "other": "We stopped + to + глагол …",
     "retry": {
      "ru": "Пожалуйста, перестань жаловаться.",
      "words": [
       "Please",
       "stop",
       "complaining"
      ],
      "extra": [
       "to"
      ],
      "answer": "Please stop complaining.",
      "why": "Перестать — *stop + -ing*: Please stop *complaining*.",
      "extraWhy": {
       "to": "*stop to complain* — «остановиться, чтобы пожаловаться». Перестать — *complaining*."
      },
      "other": "Please stop + -ing.",
      "alt": [
       "Stop complaining, please."
      ]
     }
    }
   ]
  }
 ]
};
