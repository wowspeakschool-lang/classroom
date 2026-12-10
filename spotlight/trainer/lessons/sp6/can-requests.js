/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-can-requests",
 "grade": 6,
 "group": "10+",
 "module": "Module 3 · Getting around",
 "topic": "can (permission/request)",
 "title": "Can you help me? Can I have…? — просьбы",
 "memo": {
  "rule": "Вежливая просьба начинается с *Can*. Просишь человека *сделать* что-то — Can {b:you} …? Просишь *дать* что-то тебе — Can {o:I have} …?",
  "table": {
   "head": [
    "",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "*Сделай*\nдля меня",
     "Can {b:you} + глагол …?",
     "Can {b:you} open the door, please?\nОткрой, пожалуйста, дверь."
    ],
    [
     "*Дай*\nмне",
     "Can {o:I have} + вещь …?",
     "Can {o:I have} a ticket, please?\nМожно мне билет?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Как ответить на просьбу",
    "head": [
     "",
     "Ответ",
     "По-русски"
    ],
    "rows": [
     [
      "{g:Да}",
      "{g:Sure.} / {g:Of course.}",
      "Конечно."
     ],
     [
      "{g:Да} — и даёшь вещь",
      "{g:Here you are.}",
      "Вот, пожалуйста."
     ],
     [
      "{r:Нет}",
      "{r:Sorry, I can't.}",
      "Извини, не могу."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Can you have a ticket, please?",
    "good": "Can I have a ticket, please?",
    "why": "Билет нужен *тебе* — Can *I* have…?"
   },
   {
    "bad": "Can you to help me?",
    "good": "Can you help me?",
    "why": "После can — глагол без *to*."
   },
   {
    "bad": "You can open the window, please?",
    "good": "Can you open the window, please?",
    "why": "В просьбе *Can* стоит первым."
   }
  ],
  "remember": "Делать будет *другой* → Can {b:you} …? Получить хочешь *ты* → Can {o:I have} …? И не забудь *please*.",
  "note": "*please* обычно ставят в конце: Can you help me, please? Можно и так: Can you please help me?",
  "examples": [
   {
    "en": "Excuse me, can you tell me the way to the station, please?",
    "ru": "Извините, не подскажете, как пройти к вокзалу?"
   },
   {
    "en": "Can I have a bus ticket, please? — Here you are.",
    "ru": "Можно мне билет на автобус? — Вот, пожалуйста."
   },
   {
    "en": "Can you help me with my bike? — Sure!",
    "ru": "Поможешь мне с велосипедом? — Конечно!"
   },
   {
    "en": "Can you give me a lift to school, Dad? — Sorry, I can't.",
    "ru": "Папа, подвезёшь меня до школы? — Извини, не могу."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Как начать просьбу?",
   "say": "Разложи просьбы: как они начнутся по-английски?",
   "hint": "Кто будет действовать? Если просишь человека что-то *сделать* — Can you…? Если просишь *дать тебе* вещь — Can I have…?",
   "items": [
    {
     "cols": [
      "Can *you* …?\n(сделай)",
      "Can *I have* …?\n(дай мне)"
     ],
     "why": "Человек должен что-то сделать — *Can you…?* Тебе должны что-то дать — *Can I have…?*",
     "cards": [
      {
       "t": "Покажите мне, пожалуйста, автобусную остановку.",
       "c": 0,
       "why": "Показывать будет собеседник — *Can you show me…?*"
      },
      {
       "t": "Можно мне билет до Лондона?",
       "c": 1,
       "why": "Билет нужен тебе — *Can I have a ticket…?*"
      },
      {
       "t": "Подвези меня до школы, пожалуйста.",
       "c": 0,
       "why": "Подвозить будет собеседник — *Can you give me a lift…?*"
      },
      {
       "t": "Можно мне карту метро?",
       "c": 1,
       "why": "Карта нужна тебе — *Can I have a map…?*"
      },
      {
       "t": "Помоги мне починить велосипед.",
       "c": 0,
       "why": "Помогать будет собеседник — *Can you help me…?*"
      },
      {
       "t": "Можно мне стакан воды?",
       "c": 1,
       "why": "Вода нужна тебе — *Can I have a glass of water…?*"
      }
     ],
     "retry": {
      "cols": [
       "Can *you* …?\n(сделай)",
       "Can *I have* …?\n(дай мне)"
      ],
      "why": "Человек должен что-то сделать — *Can you…?* Тебе должны что-то дать — *Can I have…?*",
      "cards": [
       {
        "t": "Подождите меня, пожалуйста.",
        "c": 0,
        "why": "Ждать будет собеседник — *Can you wait for me…?*"
       },
       {
        "t": "Можно мне расписание поездов?",
        "c": 1,
        "why": "Расписание нужно тебе — *Can I have a timetable…?*"
       },
       {
        "t": "Остановитесь здесь, пожалуйста.",
        "c": 0,
        "why": "Остановиться должен водитель — *Can you stop here…?*"
       },
       {
        "t": "Можно мне велосипедный шлем?",
        "c": 1,
        "why": "Шлем нужен тебе — *Can I have a helmet…?*"
       },
       {
        "t": "Вызови мне такси, пожалуйста.",
        "c": 0,
        "why": "Вызывать будет собеседник — *Can you call a taxi…?*"
       },
       {
        "t": "Можно мне два билета на автобус?",
        "c": 1,
        "why": "Билеты нужны тебе — *Can I have two tickets…?*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Сделай или дай?",
   "say": "Выбери, что встанет на место пропуска.",
   "hint": "Человек должен что-то *сделать* — Can you + глагол? Тебе нужна *вещь* — Can I have…?",
   "items": [
    {
     "q": "— Excuse me. ___ tell me the way to the museum, please? — Sure. Go straight on and turn left.",
     "opts": [
      {
       "t": "Can you",
       "ok": true,
       "why": "Просим собеседника объяснить дорогу — *Can you…?*"
      },
      {
       "t": "Can I",
       "why": "Так ты спрашиваешь, можно ли тебе самому это сделать. А просишь ты другого — *Can you…?*"
      },
      {
       "t": "Can you to",
       "why": "После can глагол идёт без *to*. Правильно: *Can you…?*"
      }
     ],
     "retry": {
      "q": "— ___ stop at the next corner, please? — Of course.",
      "opts": [
       {
        "t": "Can you",
        "ok": true,
        "why": "Просим собеседника остановиться — *Can you…?*"
       },
       {
        "t": "Can I",
        "why": "Так ты спрашиваешь, можно ли тебе самому это сделать. А просишь ты другого — *Can you…?*"
       },
       {
        "t": "Can you to",
        "why": "После can глагол идёт без *to*. Правильно: *Can you…?*"
       }
      ]
     }
    },
    {
     "q": "— ___ a return ticket to Brighton, please? — Here you are.",
     "opts": [
      {
       "t": "Can I have",
       "ok": true,
       "why": "Билет нужен тебе — *Can I have…?*"
      },
      {
       "t": "Can you have",
       "why": "Так получится, будто вещь возьмёт себе собеседник. А нужна она тебе — *Can I have…?*"
      },
      {
       "t": "I can have",
       "why": "Это утверждение «я могу взять». В просьбе *Can* стоит первым: *Can I have…?*"
      }
     ],
     "retry": {
      "q": "— ___ a map of the city, please? — Sure. Here you are.",
      "opts": [
       {
        "t": "Can I have",
        "ok": true,
        "why": "Карта нужна тебе — *Can I have…?*"
       },
       {
        "t": "Can you have",
        "why": "Так получится, будто вещь возьмёт себе собеседник. А нужна она тебе — *Can I have…?*"
       },
       {
        "t": "I can have",
        "why": "Это утверждение «я могу взять». В просьбе *Can* стоит первым: *Can I have…?*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В кассе",
   "say": "Выбери слова для каждой реплики с пропуском.",
   "hint": "Вещь для себя — *Can I have…?* Просьба сделать — *Can you…?* Ответ «да» — *Sure / Of course*, «нет» — *Sorry, I can't.*",
   "items": [
    {
     "names": [
      "Mike",
      "Clerk"
     ],
     "scene": "Майк покупает билет на автобусной станции.",
     "lines": [
      {
       "who": 0,
       "t": "Excuse me. ___ a ticket to Oxford, please?",
       "opts": [
        {
         "t": "Can I have",
         "ok": true,
         "why": "Билет нужен ему самому — *Can I have…?*"
        },
        {
         "t": "Can you have",
         "why": "Билет нужен не кассиру, а ему — *Can I have…?*"
        },
        {
         "t": "I can have",
         "why": "Это утверждение, а не просьба. *Can* идёт первым: *Can I have…?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "Sure. Single or return?"
      },
      {
       "who": 0,
       "t": "Return, please. And ___ tell me the time of the next bus?",
       "opts": [
        {
         "t": "can you",
         "ok": true,
         "why": "Он просит кассира сделать что-то — *can you…?*"
        },
        {
         "t": "can I",
         "why": "Так он спросил бы, можно ли ему самому это сделать. А просит он кассира — *can you…?*"
        },
        {
         "t": "you can",
         "why": "В просьбе *can* стоит перед *you*: *can you…?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "It's at ten fifteen. Here's your ticket."
      },
      {
       "who": 0,
       "t": "Thanks! Can you show me the bus stop?"
      },
      {
       "who": 1,
       "t": "___ It's over there, next to the café.",
       "opts": [
        {
         "t": "Of course.",
         "ok": true,
         "why": "Кассир соглашается и сразу показывает — *Of course.*"
        },
        {
         "t": "Sorry, I can't.",
         "why": "Так отказывают. А кассир тут же показывает, где остановка, — значит, согласился: *Of course.*"
        },
        {
         "t": "Yes, I have.",
         "why": "На просьбу с *can* так не отвечают. Согласие — *Sure.* / *Of course.*"
        }
       ]
      }
     ],
     "why": "Просим вещь — *Can I have…?* Просим сделать — *Can you…?* Соглашаемся — *Sure / Of course*, отказываем — *Sorry, I can't.*",
     "retry": {
      "names": [
       "Anna",
       "Clerk"
      ],
      "scene": "Анна покупает билет на вокзале.",
      "lines": [
       {
        "who": 0,
        "t": "Hello. ___ a ticket to Cambridge, please?",
        "opts": [
         {
          "t": "Can I have",
          "ok": true,
          "why": "Билет нужен ей самой — *Can I have…?*"
         },
         {
          "t": "Can you have",
          "why": "Билет нужен не кассиру, а ей — *Can I have…?*"
         },
         {
          "t": "I can have",
          "why": "Это утверждение, а не просьба. *Can* идёт первым: *Can I have…?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "Of course. Single or return?"
       },
       {
        "who": 0,
        "t": "Single, please. And ___ tell me the platform number?",
        "opts": [
         {
          "t": "can you",
          "ok": true,
          "why": "Она просит кассира сделать что-то — *can you…?*"
         },
         {
          "t": "can I",
          "why": "Так она спросила бы, можно ли ей самой это сделать. А просит она кассира — *can you…?*"
         },
         {
          "t": "you can",
          "why": "В просьбе *can* стоит перед *you*: *can you…?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "It's platform three. Here's your ticket."
       },
       {
        "who": 0,
        "t": "Thank you! Can you show me the way to the platform?"
       },
       {
        "who": 1,
        "t": "___ Go down these stairs and turn right.",
        "opts": [
         {
          "t": "Of course.",
          "ok": true,
          "why": "Кассир соглашается и сразу объясняет дорогу — *Of course.*"
         },
         {
          "t": "Sorry, I can't.",
          "why": "Так отказывают. А кассир тут же объясняет дорогу — значит, согласился: *Of course.*"
         },
         {
          "t": "Yes, I have.",
          "why": "На просьбу с *can* так не отвечают. Согласие — *Sure.* / *Of course.*"
         }
        ]
       }
      ],
      "why": "Просим вещь — *Can I have…?* Просим сделать — *Can you…?* Соглашаемся — *Sure / Of course*, отказываем — *Sorry, I can't.*"
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "you или I have?",
   "say": "Впиши *you* или *I have*.",
   "hint": "Человек должен что-то сделать — *Can you…?* Вещь нужна тебе — *Can I have…?*",
   "items": [
    {
     "q": "Can ___ help me with my suitcase, please?",
     "answers": [
      "you"
     ],
     "why": "Помогать будет собеседник — *Can you help me…?*",
     "wrong": [
      {
       "a": [
        "I"
       ],
       "why": "«Can I help me» — так не говорят. Помогать должен собеседник: *Can you help me…?*"
      },
      {
       "a": [
        "I have",
        "you have"
       ],
       "why": "*have* здесь лишнее: просим помочь, а не дать вещь. *Can you help me…?*"
      }
     ],
     "other": "Подумай, кто будет действовать: собеседник (*you*) или тебе дают вещь (*I have*).",
     "retry": {
      "q": "Can ___ open the window for me, please? It's very hot on the bus.",
      "answers": [
       "you"
      ],
      "why": "Открывать будет собеседник — *Can you open…?*",
      "wrong": [
       {
        "a": [
         "I"
        ],
        "why": "«Can I open the window for me» — так не говорят. Открыть должен собеседник: *Can you open…?*"
       },
       {
        "a": [
         "I have",
         "you have"
        ],
        "why": "*have* здесь лишнее: просим открыть, а не дать вещь. *Can you open…?*"
       }
      ],
      "other": "Подумай, кто будет действовать: собеседник (*you*) или тебе дают вещь (*I have*)."
     }
    },
    {
     "q": "I'm thirsty. Can ___ a glass of water, please?",
     "answers": [
      "I have"
     ],
     "why": "Вода нужна тебе — *Can I have…?*",
     "wrong": [
      {
       "a": [
        "you have"
       ],
       "why": "Вода нужна тебе, а не собеседнику — *Can I have…?*"
      },
      {
       "a": [
        "you",
        "I"
       ],
       "why": "Не хватает глагола: «Можно мне…» — *Can I have…?*"
      },
      {
       "a": [
        "I to have",
        "I has"
       ],
       "why": "После can — глагол как в словаре: без to и без -s — *Can I have…?*"
      }
     ],
     "other": "Подумай, кто будет действовать: собеседник (*you*) или тебе дают вещь (*I have*).",
     "retry": {
      "q": "I'm hungry. Can ___ a cheese sandwich, please?",
      "answers": [
       "I have"
      ],
      "why": "Бутерброд нужен тебе — *Can I have…?*",
      "wrong": [
       {
        "a": [
         "you have"
        ],
        "why": "Бутерброд нужен тебе, а не собеседнику — *Can I have…?*"
       },
       {
        "a": [
         "you",
         "I"
        ],
        "why": "Не хватает глагола: «Можно мне…» — *Can I have…?*"
       },
       {
        "a": [
         "I to have",
         "I has"
        ],
        "why": "После can — глагол как в словаре: без to и без -s — *Can I have…?*"
       }
      ],
      "other": "Подумай, кто будет действовать: собеседник (*you*) или тебе дают вещь (*I have*)."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "О чём просит мама?",
   "hint": "Просьба сделать — *can you* + глагол. *Can I have…?* — человек просит что-то для себя.",
   "items": [
    {
     "task": "Нажми на все действия (глаголы), которые мама просит сделать Тома.",
     "text": "Mum: Tom, can you help me, please? Can you take Rex for a walk? Tom: OK. Can I have my bike helmet? Mum: Here you are, and can you buy some bread on the way?",
     "ok": [
      4,
      9,
      29
     ],
     "notes": {
      "18": "*Can I have…?* — это Том просит дать ему шлем. Мама об этом не просит."
     },
     "why": "Мама просит: *can you help / take / buy…?* А *Can I have…?* — просьба самого Тома.",
     "retry": {
      "task": "Нажми на все действия (глаголы), которые папа просит сделать Кейт.",
      "text": "Dad: Kate, can you help me in the garden? Can you water the flowers, please? Kate: Sure. Can I have some lemonade first? Dad: Of course, and can you close the gate, please?",
      "ok": [
       4,
       11,
       29
      ],
      "notes": {
       "19": "*Can I have…?* — это Кейт просит дать ей лимонад. Папа об этом не просит."
      },
      "why": "Папа просит: *can you help / water / close…?* А *Can I have…?* — просьба самой Кейт."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что сказать?",
   "say": "Соедини ситуацию и просьбу.",
   "hint": "Человек должен сделать — *Can you…?* Тебе нужна вещь — *Can I have…?*",
   "items": [
    {
     "pairs": [
      {
       "l": "Хочешь, чтобы водитель остановился у парка.",
       "r": "Can you stop at the park, please?",
       "why": "Останавливается водитель — *Can you stop…?*"
      },
      {
       "l": "Тебе нужен билет на поезд.",
       "r": "Can I have a train ticket, please?",
       "why": "Билет нужен тебе — *Can I have…?*"
      },
      {
       "l": "Хочешь, чтобы друг тебя подождал.",
       "r": "Can you wait for me, please?",
       "why": "Ждать будет друг — *Can you wait…?*"
      },
      {
       "l": "Тебе нужна карта города.",
       "r": "Can I have a map of the town, please?",
       "why": "Карта нужна тебе — *Can I have…?*"
      },
      {
       "l": "Хочешь, чтобы прохожий показал дорогу к вокзалу.",
       "r": "Can you show me the way to the station, please?",
       "why": "Показывать будет прохожий — *Can you show…?*"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Хочешь, чтобы мама подвезла тебя до школы.",
        "r": "Can you give me a lift to school, please?",
        "why": "Подвозить будет мама — *Can you give me a lift…?*"
       },
       {
        "l": "Тебе нужно расписание автобусов.",
        "r": "Can I have a bus timetable, please?",
        "why": "Расписание нужно тебе — *Can I have…?*"
       },
       {
        "l": "Хочешь, чтобы брат помог тебе с велосипедом.",
        "r": "Can you help me with my bike, please?",
        "why": "Помогать будет брат — *Can you help…?*"
       },
       {
        "l": "Тебе нужен велосипедный шлем.",
        "r": "Can I have a bike helmet, please?",
        "why": "Шлем нужен тебе — *Can I have…?*"
       },
       {
        "l": "Хочешь, чтобы папа вызвал такси.",
        "r": "Can you call a taxi, please?",
        "why": "Вызывать будет папа — *Can you call…?*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи вежливо",
   "say": "Напиши просьбу целиком.",
   "hint": "Просишь сделать — *Can you* + глагол …, please? Просишь вещь — *Can I have* …, please?",
   "items": [
    {
     "src": "Close the window!",
     "task": "Сделай из приказа вежливую просьбу: Can you …, please?",
     "answers": [
      "Can you close the window, please?",
      "Can you close the window?",
      "Can you please close the window?"
     ],
     "why": "Вежливая просьба: *Can you close the window, please?*",
     "wrong": [
      {
       "a": [
        "Can I close the window, please?",
        "Can I close the window?"
       ],
       "why": "Так ты спрашиваешь разрешения сделать это сам. Просим другого — *Can you…?*"
      },
      {
       "a": [
        "Can you to close the window, please?",
        "Can you to close the window?"
       ],
       "why": "После can глагол идёт без *to*."
      },
      {
       "a": [
        "You can close the window, please?",
        "You can close the window?"
       ],
       "why": "В просьбе *Can* стоит первым: *Can you…?*"
      }
     ],
     "other": "Начни с *Can you*, дальше глагол и остальные слова, в конце *please*.",
     "retry": {
      "src": "Turn left here!",
      "task": "Сделай из приказа вежливую просьбу: Can you …, please?",
      "answers": [
       "Can you turn left here, please?",
       "Can you turn left here?",
       "Can you please turn left here?"
      ],
      "why": "Вежливая просьба: *Can you turn left here, please?*",
      "wrong": [
       {
        "a": [
         "Can I turn left here, please?",
         "Can I turn left here?"
        ],
        "why": "Так ты спрашиваешь разрешения сделать это сам. Просим другого — *Can you…?*"
       },
       {
        "a": [
         "Can you to turn left here, please?",
         "Can you to turn left here?"
        ],
        "why": "После can глагол идёт без *to*."
       },
       {
        "a": [
         "You can turn left here, please?",
         "You can turn left here?"
        ],
        "why": "В просьбе *Can* стоит первым: *Can you…?*"
       }
      ],
      "other": "Начни с *Can you*, дальше глагол и остальные слова, в конце *please*."
     }
    },
    {
     "src": "Give me a ticket!",
     "task": "Попроси вещь вежливо: Can I have …, please?",
     "answers": [
      "Can I have a ticket, please?",
      "Can I have a ticket?",
      "Can I please have a ticket?",
      "Can you give me a ticket, please?"
     ],
     "why": "Просим вещь: *Can I have a ticket, please?*",
     "wrong": [
      {
       "a": [
        "Can you have a ticket, please?",
        "Can you have a ticket?"
       ],
       "why": "Вещь нужна тебе, а не собеседнику — *Can I have…?*"
      },
      {
       "a": [
        "Can I to have a ticket, please?",
        "Can I to have a ticket?"
       ],
       "why": "После can глагол идёт без *to*."
      },
      {
       "a": [
        "I can have a ticket, please?",
        "I can have a ticket?"
       ],
       "why": "В просьбе *Can* стоит первым: *Can I have…?*"
      }
     ],
     "other": "Начни с *Can I have*, дальше вещь, в конце *please*.",
     "retry": {
      "src": "Give me a map!",
      "task": "Попроси вещь вежливо: Can I have …, please?",
      "answers": [
       "Can I have a map, please?",
       "Can I have a map?",
       "Can I please have a map?",
       "Can you give me a map, please?"
      ],
      "why": "Просим вещь: *Can I have a map, please?*",
      "wrong": [
       {
        "a": [
         "Can you have a map, please?",
         "Can you have a map?"
        ],
        "why": "Вещь нужна тебе, а не собеседнику — *Can I have…?*"
       },
       {
        "a": [
         "Can I to have a map, please?",
         "Can I to have a map?"
        ],
        "why": "После can глагол идёт без *to*."
       },
       {
        "a": [
         "I can have a map, please?",
         "I can have a map?"
        ],
        "why": "В просьбе *Can* стоит первым: *Can I have…?*"
       }
      ],
      "other": "Начни с *Can I have*, дальше вещь, в конце *please*."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Посмотри, что идёт после Can: *you* + действие или *I have* + вещь.",
   "items": [
    {
     "q": "Четыре просьбы — «сделай», одна — «дай мне». Найди её.",
     "cards": [
      {
       "t": "Can you open the door?",
       "why": "Просим сделать (открыть) — *Can you…?*"
      },
      {
       "t": "Can you carry my bag?",
       "why": "Просим сделать (понести) — *Can you…?*"
      },
      {
       "t": "Can I have a pen?",
       "why": "Лишняя: здесь просят *дать* вещь — *Can I have…?* В остальных просят *сделать*.",
       "ok": true
      },
      {
       "t": "Can you call a taxi?",
       "why": "Просим сделать (вызвать) — *Can you…?*"
      },
      {
       "t": "Can you stop here?",
       "why": "Просим сделать (остановиться) — *Can you…?*"
      }
     ],
     "why": "Сделай — *Can you* + глагол? Дай мне — *Can I have* + вещь?",
     "retry": {
      "q": "Четыре просьбы — «сделай», одна — «дай мне». Найди её.",
      "cards": [
       {
        "t": "Can you wait here?",
        "why": "Просим сделать (подождать) — *Can you…?*"
       },
       {
        "t": "Can I have a timetable?",
        "why": "Лишняя: здесь просят *дать* вещь — *Can I have…?* В остальных просят *сделать*.",
        "ok": true
       },
       {
        "t": "Can you help me?",
        "why": "Просим сделать (помочь) — *Can you…?*"
       },
       {
        "t": "Can you turn left?",
        "why": "Просим сделать (повернуть) — *Can you…?*"
       },
       {
        "t": "Can you close the window?",
        "why": "Просим сделать (закрыть) — *Can you…?*"
       }
      ],
      "why": "Сделай — *Can you* + глагол? Дай мне — *Can I have* + вещь?"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Кому нужна вещь? Если тебе — *Can I have…?*",
   "items": [
    {
     "s": "I'm thirsty. Can you have some juice, please?",
     "bad": 3,
     "fix": [
      "I"
     ],
     "why": "Сок нужен тебе — *Can I have…?*",
     "wrong": [
      {
       "a": [
        "we"
       ],
       "why": "Пить хочешь ты (I'm thirsty) — *Can I have…?*"
      }
     ],
     "pick": {
      "4": "*have* здесь на месте: «Можно мне…» — Can I *have*…?",
      "2": "*Can* в начале просьбы — верно."
     },
     "retry": {
      "s": "I want to see the city. Can you have a map, please?",
      "bad": 7,
      "fix": [
       "I"
      ],
      "why": "Карта нужна тебе — *Can I have…?*",
      "wrong": [
       {
        "a": [
         "we"
        ],
        "why": "Город хочешь посмотреть ты (I want…) — *Can I have…?*"
       }
      ],
      "pick": {
       "8": "*have* здесь на месте: «Можно мне…» — Can I *have*…?",
       "6": "*Can* в начале просьбы — верно."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "Сделай — *Can you* + глагол без to. Дай мне — *Can I have…?* Ответ: *Sure / Of course / Here you are* или *Sorry, I can't.*",
   "items": [
    {
     "q": "Правильно ли составлена просьба и подходит ли ответ?",
     "rows": [
      {
       "s": "— Can you help me with my bike? — Sure!",
       "ok": true,
       "why": "Всё верно: просьба *Can you help…?*, ответ *Sure!*",
       "brief": "Can you help… — Sure!"
      },
      {
       "s": "Can you to open the window, please?",
       "ok": false,
       "why": "После can глагол без to: *Can you open the window, please?*",
       "brief": "без to."
      },
      {
       "s": "— Can I have a ticket, please? — Here you are.",
       "ok": true,
       "why": "Всё верно: просят вещь — отдают со словами *Here you are.*",
       "brief": "вещь → Here you are."
      },
      {
       "s": "I'm hungry. Can you have a sandwich, please?",
       "ok": false,
       "why": "Есть хочешь ты — *Can I have a sandwich, please?*",
       "brief": "вещь для себя — Can I have."
      },
      {
       "s": "— Can you give me a lift to the station? — Sorry, I can't. My car is at the garage.",
       "ok": true,
       "why": "Всё верно: вежливый отказ — *Sorry, I can't.*",
       "brief": "отказ — Sorry, I can't."
      }
     ],
     "why": "Сделай — *Can you…?* Дай мне — *Can I have…?* После can — без to.",
     "retry": {
      "q": "Правильно ли составлена просьба и подходит ли ответ?",
      "rows": [
       {
        "s": "— Can you wait for me, please? — Of course.",
        "ok": true,
        "why": "Всё верно: просьба *Can you wait…?*, ответ *Of course.*",
        "brief": "Can you wait… — Of course."
       },
       {
        "s": "Can I to have a bus ticket, please?",
        "ok": false,
        "why": "После can глагол без to: *Can I have a bus ticket, please?*",
        "brief": "без to."
       },
       {
        "s": "— Can I have a map, please? — Here you are.",
        "ok": true,
        "why": "Всё верно: просят вещь — отдают со словами *Here you are.*",
        "brief": "вещь → Here you are."
       },
       {
        "s": "You can show me the way to the bank, please?",
        "ok": false,
        "why": "В просьбе *Can* стоит первым: *Can you show me the way…?*",
        "brief": "Can — первым."
       },
       {
        "s": "— Can you call a taxi for me? — Sorry, I can't. My phone isn't working.",
        "ok": true,
        "why": "Всё верно: вежливый отказ — *Sorry, I can't.*",
        "brief": "отказ — Sorry, I can't."
       }
      ],
      "why": "Сделай — *Can you…?* Дай мне — *Can I have…?* После can — без to."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери просьбу",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Просьба: *Can you* + глагол (без to) + остальные слова + *please*.",
   "items": [
    {
     "ru": "Подскажите, пожалуйста, как пройти к вокзалу?",
     "words": [
      "can",
      "you",
      "tell",
      "me",
      "the",
      "way",
      "to",
      "the",
      "station",
      "please"
     ],
     "extra": [
      "to tell"
     ],
     "answer": "Can you tell me the way to the station, please?",
     "why": "Просим сделать: *Can you tell me…?*",
     "wrong": [
      {
       "a": "you can tell me the way to the station please",
       "why": "Получилось утверждение «вы можете». В просьбе *Can* стоит первым: *Can you tell…?*"
      }
     ],
     "extraWhy": {
      "to tell": "После can глагол идёт без *to*."
     },
     "other": "Просьба начинается с *Can*, потом *you*, глагол и остальные слова.",
     "retry": {
      "ru": "Помоги мне, пожалуйста, с чемоданом.",
      "words": [
       "can",
       "you",
       "help",
       "me",
       "with",
       "my",
       "suitcase",
       "please"
      ],
      "extra": [
       "to help"
      ],
      "answer": "Can you help me with my suitcase, please?",
      "why": "Просим сделать: *Can you help me…?*",
      "wrong": [
       {
        "a": "you can help me with my suitcase please",
        "why": "Получилось утверждение «ты можешь». В просьбе *Can* стоит первым: *Can you help…?*"
       }
      ],
      "extraWhy": {
       "to help": "После can глагол идёт без *to*."
      },
      "other": "Просьба начинается с *Can*, потом *you*, глагол и остальные слова."
     }
    }
   ]
  }
 ]
};
