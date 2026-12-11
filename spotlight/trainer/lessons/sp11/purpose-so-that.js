/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-purpose-so-that",
 "grade": 11,
 "group": "10+",
 "module": "Module 2 · Where there's a will there's a way",
 "topic": "Clauses of purpose",
 "title": "Цель: so that + can / could, won't / wouldn't",
 "memo": {
  "rule": "*so that* = «чтобы». После него — целое предложение: *кто* + can / will (сейчас, в будущем) или could / would (в прошлом).",
  "table": {
   "head": [
    "",
    "Сейчас / в будущем",
    "В прошлом"
   ],
   "rows": [
    [
     "{g:чтобы}",
     "so that + {b:can / will}\nI'll send you my notes so that you {b:can} revise.\nЯ пришлю тебе конспект, чтобы ты могла повторить.",
     "so that + {o:could / would}\nI sent her my notes so that she {o:could} revise.\nЯ отправил ей конспект, чтобы она могла повторить."
    ],
    [
     "{r:чтобы не}",
     "so that + {b:can't / won't}\nLet's whisper so that Dad {b:won't} wake up.\nДавай шептаться, чтобы папа не проснулся.",
     "so that + {o:couldn't / wouldn't}\nWe whispered so that Dad {o:wouldn't} wake up.\nМы шептались, чтобы папа не проснулся."
    ]
   ]
  },
  "tables": [
   {
    "title": "so that или to?",
    "head": [
     "Кто",
     "Пример"
    ],
    "rows": [
     [
      "*Один* человек и делает, и получает результат — чаще просто to",
      "I got up early {b:to} revise.\nЯ встал рано, чтобы повторить."
     ],
     [
      "*Разные* люди — so that",
      "Mum woke me up {b:so that} I {o:wouldn't} be late.\nМама разбудила меня, чтобы я не опоздал."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Dan spoke slowly so that we can understand him.",
    "good": "Dan spoke slowly so that we could understand him.",
    "why": "spoke — прошлое, значит *could / would*."
   },
   {
    "bad": "She left a note so that her mum not worry.",
    "good": "She left a note so that her mum wouldn't worry.",
    "why": "После so that — кто + *won't / wouldn't* + глагол."
   },
   {
    "bad": "I'll text you so that you won't to worry.",
    "good": "I'll text you so that you won't worry.",
    "why": "После can / will / could / would — глагол без to."
   }
  ],
  "remember": "Смотри на первую часть: {b:сейчас / будущее → can, will}; {o:прошлое → could, would}.",
  "note": "«Чтобы не», когда люди *разные*, — so that + {r:won't / wouldn't}. Если человек один — чаще so as not to / in order not to. В разговоре that иногда опускают: so you can relax.",
  "examples": [
   {
    "en": "I'll lend you my notes so that you can revise.",
    "ru": "Я дам тебе свой конспект, чтобы ты мог повторить."
   },
   {
    "en": "Lucy turned the music down so that her brother could concentrate.",
    "ru": "Люси сделала музыку тише, чтобы брат мог сосредоточиться."
   },
   {
    "en": "Let's talk quietly so that we won't disturb anyone.",
    "ru": "Давай говорить тихо, чтобы никому не мешать."
   },
   {
    "en": "Dad drove me to school so that I wouldn't be late for the exam.",
    "ru": "Папа отвёз меня в школу, чтобы я не опоздал на экзамен."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "can или could?",
   "hint": "Посмотри на первую часть предложения: сейчас или будущее — *can / will (can't / won't)*; прошлое — *could / would (couldn't / wouldn't)*.",
   "items": [
    {
     "q": "I'll give you my notes so that you ___ revise for the test.",
     "opts": [
      {
       "t": "can",
       "ok": true,
       "why": "I'll give — будущее, поэтому *can*: so that you can revise."
      },
      {
       "t": "could",
       "why": "could — для прошлого. Тут I'll give — будущее: *can*."
      },
      {
       "t": "to",
       "why": "После so that нужно целое предложение: кто + *can* + глагол."
      }
     ],
     "retry": {
      "q": "Let's leave now so that we ___ get good seats.",
      "opts": [
       {
        "t": "can",
        "ok": true,
        "why": "Let's leave — сейчас, поэтому *can*: so that we can get."
       },
       {
        "t": "could",
        "why": "could — для прошлого. Тут Let's leave — сейчас: *can*."
       },
       {
        "t": "to",
        "why": "После so that нужно целое предложение: кто + *can* + глагол."
       }
      ]
     }
    },
    {
     "q": "Dan turned the music down so that his sister ___ concentrate.",
     "opts": [
      {
       "t": "could",
       "ok": true,
       "why": "turned — прошлое, поэтому *could*."
      },
      {
       "t": "can",
       "why": "can — для настоящего и будущего. turned — прошлое: *could*."
      },
      {
       "t": "will",
       "why": "will — для настоящего и будущего. turned — прошлое: *could* (или would)."
      }
     ],
     "retry": {
      "q": "Lucy wrote the address down so that her friend ___ find the café.",
      "opts": [
       {
        "t": "could",
        "ok": true,
        "why": "wrote — прошлое, поэтому *could*."
       },
       {
        "t": "can",
        "why": "can — для настоящего и будущего. wrote — прошлое: *could*."
       },
       {
        "t": "will",
        "why": "will — для настоящего и будущего. wrote — прошлое: *could* (или would)."
       }
      ]
     }
    },
    {
     "q": "Please speak quietly so that you ___ wake the baby.",
     "opts": [
      {
       "t": "won't",
       "ok": true,
       "why": "Просьба сейчас, «чтобы не» — *won't*."
      },
      {
       "t": "wouldn't",
       "why": "wouldn't — для прошлого. Здесь просьба сейчас: *won't*."
      },
      {
       "t": "not",
       "why": "После so that нужно кто + *won't* + глагол, одного not мало."
      }
     ],
     "retry": {
      "q": "I'll put a sticker on the door so that Mum ___ come in while I'm studying.",
      "opts": [
       {
        "t": "won't",
        "ok": true,
        "why": "I'll put — будущее, «чтобы не» — *won't*."
       },
       {
        "t": "wouldn't",
        "why": "wouldn't — для прошлого. Тут I'll put — будущее: *won't*."
       },
       {
        "t": "not",
        "why": "После so that нужно кто + *won't* + глагол, одного not мало."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Какое продолжение?",
   "hint": "Первая часть в настоящем или будущем — дальше *can / will*. В прошлом — *could / would*.",
   "items": [
    {
     "cols": [
      "…so that … can / will",
      "…so that … could / would"
     ],
     "why": "Сейчас и будущее → can / will; прошлое → could / would.",
     "cards": [
      {
       "t": "I always set two alarms so that I…",
       "c": 0,
       "why": "always set — сейчас, привычка: can / will."
      },
      {
       "t": "Last night I set two alarms so that I…",
       "c": 1,
       "why": "Last night set — прошлое: could / would."
      },
      {
       "t": "I'll write a list so that I…",
       "c": 0,
       "why": "I'll write — будущее: can / will."
      },
      {
       "t": "She whispered so that the baby…",
       "c": 1,
       "why": "whispered — прошлое: could / would."
      },
      {
       "t": "Let's book the tickets now so that we…",
       "c": 0,
       "why": "Let's book — сейчас: can / will."
      },
      {
       "t": "He saved his pocket money so that he…",
       "c": 1,
       "why": "saved — прошлое: could / would."
      }
     ],
     "retry": {
      "cols": [
       "…so that … can / will",
       "…so that … could / would"
      ],
      "why": "Сейчас и будущее → can / will; прошлое → could / would.",
      "cards": [
       {
        "t": "I usually revise at the library so that I…",
        "c": 0,
        "why": "usually revise — сейчас, привычка: can / will."
       },
       {
        "t": "Yesterday I revised at the library so that I…",
        "c": 1,
        "why": "Yesterday revised — прошлое: could / would."
       },
       {
        "t": "We'll leave at seven so that we…",
        "c": 0,
        "why": "We'll leave — будущее: can / will."
       },
       {
        "t": "Mum hid the sweets so that we…",
        "c": 1,
        "why": "hid — прошлое: could / would."
       },
       {
        "t": "Turn off the TV so that your brother…",
        "c": 0,
        "why": "Turn off — просьба сейчас: can / will."
       },
       {
        "t": "Tom joined a gym so that he…",
        "c": 1,
        "why": "joined — прошлое: could / would."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши can, could, won't или wouldn't",
   "say": "Впиши одно слово.",
   "hint": "Первая часть в прошлом — *could / wouldn't*. Сейчас или будущее — *can / won't*.",
   "items": [
    {
     "q": "Mum woke me up early so that I ___ be late.",
     "answers": [
      "wouldn't",
      "would not"
     ],
     "why": "woke — прошлое, «чтобы не» — *wouldn't*.",
     "wrong": [
      {
       "a": [
        "won't",
        "will not"
       ],
       "why": "won't — для настоящего и будущего. woke — прошлое: *wouldn't*."
      },
      {
       "a": [
        "not"
       ],
       "why": "Нужно *wouldn't* — одного not мало."
      }
     ],
     "other": "Мама разбудила (в прошлом), чтобы я НЕ опоздал. Какое отрицание нужно?",
     "retry": {
      "q": "Dad drove us to school so that we ___ miss the start of the exam.",
      "answers": [
       "wouldn't",
       "would not"
      ],
      "why": "drove — прошлое, «чтобы не» — *wouldn't*.",
      "wrong": [
       {
        "a": [
         "won't",
         "will not"
        ],
        "why": "won't — для настоящего и будущего. drove — прошлое: *wouldn't*."
       },
       {
        "a": [
         "not"
        ],
        "why": "Нужно *wouldn't* — одного not мало."
       }
      ],
      "other": "Папа отвёз (в прошлом), чтобы мы НЕ пропустили начало. Какое отрицание нужно?"
     }
    },
    {
     "q": "I'm sending you the link now so that you ___ watch the video tonight.",
     "answers": [
      "can",
      "will"
     ],
     "why": "I'm sending — сейчас: *can* (или will).",
     "wrong": [
      {
       "a": [
        "could"
       ],
       "why": "could — для прошлого. I'm sending — сейчас: *can*."
      }
     ],
     "other": "Отправляю сейчас — чтобы ты МОГ посмотреть. Какое слово?",
     "retry": {
      "q": "We'll start at nine so that everyone ___ get home before dark.",
      "answers": [
       "can",
       "will"
      ],
      "why": "We'll start — будущее: *can* (или will).",
      "wrong": [
       {
        "a": [
         "could",
         "would"
        ],
        "why": "could / would — для прошлого. We'll start — будущее: *can*."
       }
      ],
      "other": "Начнём в будущем — чтобы все МОГЛИ вернуться засветло. Какое слово?"
     }
    },
    {
     "q": "Ann spoke slowly so that the new student ___ understand her.",
     "answers": [
      "could",
      "would"
     ],
     "why": "spoke — прошлое: *could* (или would).",
     "wrong": [
      {
       "a": [
        "can",
        "will"
       ],
       "why": "can / will — для настоящего и будущего. spoke — прошлое: *could*."
      }
     ],
     "other": "Энн говорила (в прошлом), чтобы новенький МОГ понять. Какое слово?",
     "retry": {
      "q": "The teacher wrote the rules on the board so that we ___ remember them.",
      "answers": [
       "could",
       "would"
      ],
      "why": "wrote — прошлое: *could* (или would).",
      "wrong": [
       {
        "a": [
         "can",
         "will"
        ],
        "why": "can / will — для настоящего и будущего. wrote — прошлое: *could*."
       }
      ],
      "other": "Учитель написал (в прошлом), чтобы мы МОГЛИ запомнить. Какое слово?"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Подготовка к контрольной",
   "hint": "Смотри на первую часть реплики: прошлое — *could / wouldn't*, сейчас или будущее — *can / won't / can't*.",
   "items": [
    {
     "names": [
      "Lucy",
      "Dan"
     ],
     "scene": "Lucy has a chemistry test tomorrow. She calls her classmate Dan.",
     "lines": [
      {
       "who": 0,
       "t": "Dan, can you help me with chemistry? I want to revise tonight so that I ___ panic in the test.",
       "opts": [
        {
         "t": "won't",
         "ok": true,
         "why": "I want — сейчас, «чтобы не» — *won't* panic."
        },
        {
         "t": "wouldn't",
         "why": "wouldn't — для прошлого. Люси говорит о сегодняшнем вечере: *won't*."
        },
        {
         "t": "not",
         "why": "После so that нужно кто + *won't* + глагол, одного not мало."
        }
       ]
      },
      {
       "who": 1,
       "t": "Sure. Last year my brother explained everything to me so that I ___ pass.",
       "opts": [
        {
         "t": "could",
         "ok": true,
         "why": "Last year explained — прошлое: *could*."
        },
        {
         "t": "can",
         "why": "can — для настоящего и будущего. Last year — прошлое: *could*."
        },
        {
         "t": "will",
         "why": "will — для будущего. Last year — прошлое: *could*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! I'll switch off my phone so that my friends ___ distract me.",
       "opts": [
        {
         "t": "can't",
         "ok": true,
         "why": "I'll switch off — будущее, «чтобы не могли» — *can't*."
        },
        {
         "t": "couldn't",
         "why": "couldn't — для прошлого. I'll switch off — будущее: *can't*."
        },
        {
         "t": "don't can",
         "why": "Так не говорят: отрицание от can — *can't*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Good idea. Let's start at six so that we ___ finish before dinner.",
       "opts": [
        {
         "t": "can",
         "ok": true,
         "why": "Let's start — сейчас, будущее: *can*."
        },
        {
         "t": "could",
         "why": "could — для прошлого. Let's start — сейчас: *can*."
        },
        {
         "t": "to",
         "why": "После so that нужно кто + *can* + глагол."
        }
       ]
      }
     ],
     "why": "Сейчас / будущее → can, will, can't, won't; прошлое → could, would, couldn't, wouldn't.",
     "retry": {
      "names": [
       "Mia",
       "Ben"
      ],
      "scene": "Mia and Ben are planning a surprise party for their friend Anna.",
      "lines": [
       {
        "who": 0,
        "t": "Yesterday I hid the cake in the garage so that Anna ___ see it.",
        "opts": [
         {
          "t": "wouldn't",
          "ok": true,
          "why": "Yesterday hid — прошлое, «чтобы не» — *wouldn't*."
         },
         {
          "t": "won't",
          "why": "won't — для настоящего и будущего. Yesterday — прошлое: *wouldn't*."
         },
         {
          "t": "not",
          "why": "После so that нужно кто + *wouldn't* + глагол, одного not мало."
         }
        ]
       },
       {
        "who": 1,
        "t": "Smart! And I told her parents about it so that they ___ help us.",
        "opts": [
         {
          "t": "could",
          "ok": true,
          "why": "told — прошлое: *could*."
         },
         {
          "t": "can",
          "why": "can — для настоящего и будущего. told — прошлое: *could*."
         },
         {
          "t": "will",
          "why": "will — для будущего. told — прошлое: *could*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Let's send the invitations today so that everyone ___ come.",
        "opts": [
         {
          "t": "can",
          "ok": true,
          "why": "Let's send — сейчас: *can*."
         },
         {
          "t": "could",
          "why": "could — для прошлого. Let's send — сейчас: *can*."
         },
         {
          "t": "to",
          "why": "После so that нужно кто + *can* + глагол."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK. And we'll whisper at school so that Anna ___ hear us.",
        "opts": [
         {
          "t": "won't",
          "ok": true,
          "why": "we'll whisper — будущее, «чтобы не» — *won't*."
         },
         {
          "t": "wouldn't",
          "why": "wouldn't — для прошлого. we'll whisper — будущее: *won't*."
         },
         {
          "t": "not",
          "why": "После so that нужно кто + *won't* + глагол, одного not мало."
         }
        ]
       }
      ],
      "why": "Сейчас / будущее → can, will, can't, won't; прошлое → could, would, couldn't, wouldn't."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Соедини с помощью so that",
   "hint": "Второе предложение — цель для *другого* человека. Сейчас / будущее — *can / won't*; прошлое — *could / wouldn't*.",
   "items": [
    {
     "src": "I'll lend Tom my bike. He wants to get to school faster.",
     "task": "Соедини с помощью so that.",
     "answers": [
      "I'll lend Tom my bike so that he can get to school faster.",
      "I will lend Tom my bike so that he can get to school faster."
     ],
     "why": "I'll lend — будущее: so that he *can* get.",
     "wrong": [
      {
       "a": [
        "I'll lend Tom my bike so that he could get to school faster."
       ],
       "why": "could — для прошлого. I'll lend — будущее: *can*."
      },
      {
       "a": [
        "I'll lend Tom my bike to get to school faster."
       ],
       "why": "Ехать будет Том, а не я — люди разные, нужно *so that he can* get."
      }
     ],
     "other": "I'll lend Tom my bike so that he … + глагол.",
     "retry": {
      "src": "I'll send Kate the notes. She wants to revise tonight.",
      "task": "Соедини с помощью so that.",
      "answers": [
       "I'll send Kate the notes so that she can revise tonight.",
       "I will send Kate the notes so that she can revise tonight."
      ],
      "why": "I'll send — будущее: so that she *can* revise.",
      "wrong": [
       {
        "a": [
         "I'll send Kate the notes so that she could revise tonight."
        ],
        "why": "could — для прошлого. I'll send — будущее: *can*."
       },
       {
        "a": [
         "I'll send Kate the notes to revise tonight."
        ],
        "why": "Повторять будет Кейт, а не я — люди разные, нужно *so that she can* revise."
       }
      ],
      "other": "I'll send Kate the notes so that she … + глагол."
     }
    },
    {
     "src": "Mrs Brown spoke loudly. She wanted everyone to hear her.",
     "task": "Соедини с помощью so that.",
     "answers": [
      "Mrs Brown spoke loudly so that everyone could hear her.",
      "Mrs Brown spoke loudly so that everyone would hear her."
     ],
     "why": "spoke — прошлое: so that everyone *could* hear.",
     "wrong": [
      {
       "a": [
        "Mrs Brown spoke loudly so that everyone can hear her."
       ],
       "why": "can — для настоящего и будущего. spoke — прошлое: *could*."
      }
     ],
     "other": "Mrs Brown spoke loudly so that everyone … hear her.",
     "retry": {
      "src": "Dad gave me a lift. He wanted me to arrive on time.",
      "task": "Соедини с помощью so that.",
      "answers": [
       "Dad gave me a lift so that I could arrive on time.",
       "Dad gave me a lift so that I would arrive on time."
      ],
      "why": "gave — прошлое: so that I *could* arrive.",
      "wrong": [
       {
        "a": [
         "Dad gave me a lift so that I can arrive on time."
        ],
        "why": "can — для настоящего и будущего. gave — прошлое: *could*."
       }
      ],
      "other": "Dad gave me a lift so that I … arrive on time."
     }
    },
    {
     "src": "Jack tiptoed into the room. He didn't want his brother to wake up.",
     "task": "Соедини с помощью so that.",
     "answers": [
      "Jack tiptoed into the room so that his brother wouldn't wake up.",
      "Jack tiptoed into the room so that his brother would not wake up."
     ],
     "why": "tiptoed — прошлое, «чтобы не» — *wouldn't*.",
     "wrong": [
      {
       "a": [
        "Jack tiptoed into the room so that his brother won't wake up."
       ],
       "why": "won't — для настоящего и будущего. tiptoed — прошлое: *wouldn't*."
      }
     ],
     "other": "Jack tiptoed into the room so that his brother … wake up.",
     "retry": {
      "src": "I hid the chocolate. I didn't want my sister to find it.",
      "task": "Соедини с помощью so that.",
      "answers": [
       "I hid the chocolate so that my sister wouldn't find it.",
       "I hid the chocolate so that my sister would not find it.",
       "I hid the chocolate so that my sister couldn't find it.",
       "I hid the chocolate so that my sister could not find it."
      ],
      "why": "hid — прошлое, «чтобы не» — *wouldn't* (или couldn't).",
      "wrong": [
       {
        "a": [
         "I hid the chocolate so that my sister won't find it.",
         "I hid the chocolate so that my sister can't find it."
        ],
        "why": "won't / can't — для настоящего и будущего. hid — прошлое: *wouldn't*."
       }
      ],
      "other": "I hid the chocolate so that my sister … find it."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно ли составлено предложение?",
   "hint": "Проверь: совпадает ли can/could с временем первой части, есть ли после so that «кто», нет ли лишнего to.",
   "items": [
    {
     "q": "Оцени каждое предложение.",
     "labels": [
      "Правильно",
      "Есть ошибка"
     ],
     "rows": [
      {
       "s": "I'll call Mum so that she won't worry.",
       "ok": true,
       "why": "Верно: I'll call — будущее, *won't*.",
       "brief": "будущее → won't."
      },
      {
       "s": "Ben spoke slowly so that we can understand him.",
       "ok": false,
       "why": "spoke — прошлое: so that we *could* understand him.",
       "brief": "Да: прошлое → could."
      },
      {
       "s": "She left a note so that her parents wouldn't worry.",
       "ok": true,
       "why": "Верно: left — прошлое, *wouldn't*.",
       "brief": "прошлое → wouldn't."
      },
      {
       "s": "Let's leave now so that we can to catch the bus.",
       "ok": false,
       "why": "После can глагол без to: so that we can *catch*.",
       "brief": "Да: can + глагол без to."
      },
      {
       "s": "Turn off the light so that your sister can sleep.",
       "ok": true,
       "why": "Верно: просьба сейчас, *can*.",
       "brief": "сейчас → can."
      },
      {
       "s": "We whispered so that Dad won't wake up.",
       "ok": false,
       "why": "whispered — прошлое: so that Dad *wouldn't* wake up.",
       "brief": "Да: прошлое → wouldn't."
      }
     ],
     "why": "Сейчас / будущее → can, won't; прошлое → could, wouldn't; после модального глагола — без to.",
     "retry": {
      "q": "Оцени каждое предложение.",
      "labels": [
       "Правильно",
       "Есть ошибка"
      ],
      "rows": [
       {
        "s": "I'll text you the address so that you can find us.",
        "ok": true,
        "why": "Верно: I'll text — будущее, *can*.",
        "brief": "будущее → can."
       },
       {
        "s": "Last Saturday Mum drove me to the library so that I can study there.",
        "ok": false,
        "why": "drove — прошлое: so that I *could* study there.",
        "brief": "Да: прошлое → could."
       },
       {
        "s": "We hid the present so that Anna wouldn't see it.",
        "ok": true,
        "why": "Верно: hid — прошлое, *wouldn't*.",
        "brief": "прошлое → wouldn't."
       },
       {
        "s": "Speak louder so that everyone will to hear you.",
        "ok": false,
        "why": "После will глагол без to: so that everyone will *hear* you.",
        "brief": "Да: will + глагол без to."
       },
       {
        "s": "Close the door so that the cat can't get out.",
        "ok": true,
        "why": "Верно: просьба сейчас, *can't*.",
        "brief": "сейчас → can't."
       },
       {
        "s": "He wore a hat so that nobody will recognise him.",
        "ok": false,
        "why": "wore — прошлое: so that nobody *would* recognise him.",
        "brief": "Да: прошлое → would."
       }
      ],
      "why": "Сейчас / будущее → can, will, can't; прошлое → could, would; после модального глагола — без to."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "so that + кто + can / could / won't / wouldn't + глагол. Время второй части — как в первой. Одно слово лишнее.",
   "items": [
    {
     "ru": "Учитель говорил медленно, чтобы мы могли понять.",
     "words": [
      "The",
      "teacher",
      "spoke",
      "slowly",
      "so",
      "that",
      "we",
      "could",
      "understand"
     ],
     "extra": [
      "can"
     ],
     "answer": "The teacher spoke slowly so that we could understand.",
     "alt": [],
     "why": "spoke — прошлое: so that we *could* understand.",
     "extraWhy": {
      "can": "spoke — прошлое, поэтому could, а не can."
     },
     "wrong": [],
     "retry": {
      "ru": "Мама купила мне велосипед, чтобы я мог ездить в школу.",
      "words": [
       "Mum",
       "bought",
       "me",
       "a",
       "bike",
       "so",
       "that",
       "I",
       "could",
       "ride",
       "to",
       "school"
      ],
      "extra": [
       "can"
      ],
      "answer": "Mum bought me a bike so that I could ride to school.",
      "alt": [],
      "why": "bought — прошлое: so that I *could* ride.",
      "extraWhy": {
       "can": "bought — прошлое, поэтому could, а не can."
      },
      "wrong": []
     }
    },
    {
     "ru": "Я позвоню тебе, чтобы ты не волновалась.",
     "words": [
      "I'll",
      "call",
      "you",
      "so",
      "that",
      "you",
      "won't",
      "worry"
     ],
     "extra": [
      "wouldn't"
     ],
     "answer": "I'll call you so that you won't worry.",
     "alt": [],
     "why": "I'll call — будущее: so that you *won't* worry.",
     "extraWhy": {
      "wouldn't": "I'll call — будущее, поэтому won't, а не wouldn't."
     },
     "wrong": [],
     "retry": {
      "ru": "Давай выйдем пораньше, чтобы не опоздать на поезд.",
      "words": [
       "Let's",
       "leave",
       "early",
       "so",
       "that",
       "we",
       "won't",
       "miss",
       "the",
       "train"
      ],
      "extra": [
       "wouldn't"
      ],
      "answer": "Let's leave early so that we won't miss the train.",
      "alt": [],
      "why": "Let's leave — сейчас: so that we *won't* miss.",
      "extraWhy": {
       "wouldn't": "Let's leave — сейчас, поэтому won't, а не wouldn't."
      },
      "wrong": []
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Время второй части — как в первой: прошлое → could / wouldn't; сейчас и будущее → can / won't. После can — глагол без -s.",
   "items": [
    {
     "s": "Dad left early so that he can catch the train.",
     "bad": 6,
     "fix": [
      "could",
      "would"
     ],
     "why": "left — прошлое: so that he *could* catch.",
     "wrong": [
      {
       "a": [
        "will"
       ],
       "why": "will — для будущего. left — прошлое: *could*."
      }
     ],
     "retry": {
      "s": "Lucy saved money so that she can buy a guitar.",
      "bad": 6,
      "fix": [
       "could",
       "would"
      ],
      "why": "saved — прошлое: so that she *could* buy.",
      "wrong": [
       {
        "a": [
         "will"
        ],
        "why": "will — для будущего. saved — прошлое: *could*."
       }
      ]
     }
    },
    {
     "s": "I'll whisper so that the baby wouldn't wake up.",
     "bad": 6,
     "fix": [
      "won't",
      "will not"
     ],
     "why": "I'll whisper — будущее: so that the baby *won't* wake up.",
     "wrong": [
      {
       "a": [
        "didn't",
        "doesn't"
       ],
       "why": "В цели после so that — *won't* (будущее)."
      }
     ],
     "retry": {
      "s": "We'll leave a note so that Mum wouldn't worry.",
      "bad": 7,
      "fix": [
       "won't",
       "will not"
      ],
      "why": "We'll leave — будущее: so that Mum *won't* worry.",
      "wrong": [
       {
        "a": [
         "didn't",
         "doesn't"
        ],
        "why": "В цели после so that — *won't* (будущее)."
       }
      ]
     }
    },
    {
     "s": "Speak louder so that everyone can hears you.",
     "bad": 6,
     "fix": [
      "hear"
     ],
     "why": "После can — глагол в начальной форме: can *hear*.",
     "wrong": [
      {
       "a": [
        "to hear",
        "hearing"
       ],
       "why": "После can — просто *hear*, без to и -ing."
      }
     ],
     "retry": {
      "s": "I'll draw a map so that you can finds the house.",
      "bad": 8,
      "fix": [
       "find"
      ],
      "why": "После can — глагол в начальной форме: can *find*.",
      "wrong": [
       {
        "a": [
         "to find",
         "finding"
        ],
        "why": "После can — просто *find*, без to и -ing."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини части",
   "hint": "Время второй части — как в первой: сейчас / будущее → can, won't; прошлое → could, wouldn't.",
   "items": [
    {
     "pairs": [
      {
       "l": "I'll lend you my notes",
       "r": "so that you can revise.",
       "why": "I'll lend — будущее → *can*."
      },
      {
       "l": "I lent Kate my notes",
       "r": "so that she could revise.",
       "why": "lent — прошлое → *could*."
      },
      {
       "l": "Close the window",
       "r": "so that the papers won't blow away.",
       "why": "Просьба сейчас → *won't*."
      },
      {
       "l": "He closed the window",
       "r": "so that the papers wouldn't blow away.",
       "why": "closed — прошлое → *wouldn't*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I'll explain the rule again",
        "r": "so that you can understand it.",
        "why": "I'll explain — будущее → *can*."
       },
       {
        "l": "The teacher explained the rule again",
        "r": "so that we could understand it.",
        "why": "explained — прошлое → *could*."
       },
       {
        "l": "Hide the cake",
        "r": "so that Anna won't see it.",
        "why": "Просьба сейчас → *won't*."
       },
       {
        "l": "We hid the cake",
        "r": "so that Anna wouldn't see it.",
        "why": "hid — прошлое → *wouldn't*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Сравни время первой и второй части: прошлое → could / wouldn't, сейчас и будущее → can / won't.",
   "items": [
    {
     "q": "Три предложения верные, одно — с ошибкой. Найди его.",
     "cards": [
      {
       "t": "I'll hurry so that I won't miss the bus.",
       "why": "Верно: будущее → won't."
      },
      {
       "t": "She hurried so that she wouldn't miss the bus.",
       "why": "Верно: прошлое → wouldn't."
      },
      {
       "t": "We hurried so that we can catch the bus.",
       "ok": true,
       "why": "Ошибка: hurried — прошлое, нужно *could* catch."
      },
      {
       "t": "Hurry up so that you can catch the bus.",
       "why": "Верно: просьба сейчас → can."
      }
     ],
     "why": "Время второй части повторяет первую: прошлое → could / wouldn't.",
     "retry": {
      "q": "Три предложения верные, одно — с ошибкой. Найди его.",
      "cards": [
       {
        "t": "I'll speak slowly so that you can understand.",
        "why": "Верно: будущее → can."
       },
       {
        "t": "Yesterday I spoke slowly so that you can understand.",
        "ok": true,
        "why": "Ошибка: spoke — прошлое, нужно *could* understand."
       },
       {
        "t": "He spoke slowly so that we could understand.",
        "why": "Верно: прошлое → could."
       },
       {
        "t": "Speak slowly so that everyone can follow.",
        "why": "Верно: просьба сейчас → can."
       }
      ],
      "why": "Время второй части повторяет первую: прошлое → could / wouldn't."
     }
    }
   ]
  }
 ]
};
