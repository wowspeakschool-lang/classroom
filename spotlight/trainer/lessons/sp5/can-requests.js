/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-can-requests",
 "grade": 5,
 "group": "10+",
 "module": "Module 10 · Holidays",
 "topic": "can (permission/request)",
 "title": "Can you help me? Can I help you?",
 "memo": {
  "rule": "С *can* можно не только спрашивать разрешения, но и *просить* («Можешь…?», «Можно мне…?») и *предлагать помощь* («Давай я…?»).",
  "table": {
   "head": [
    "",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "{b:Просьба:}\nсделай",
     "Can {b:you} + глагол?",
     "Can {b:you} help me, please?\nПомоги мне, пожалуйста."
    ],
    [
     "{b:Просьба:}\nдай мне",
     "Can {b:I have} + вещь?",
     "Can {b:I have} a map, please?\nДайте мне, пожалуйста, карту."
    ],
    [
     "{o:Помощь:}\nдавай я",
     "Can {o:I} + глагол?",
     "Can {o:I} carry your bag?\nДавай я понесу твою сумку?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Как ответить",
    "head": [
     "",
     "Да",
     "Нет"
    ],
    "rows": [
     [
      "{b:На просьбу}",
      "{g:Sure.} / {g:Of course.}\nКонечно.\n{g:Here you are.}\nВот, пожалуйста.",
      "{r:Sorry, I can't.}\nИзвини, не могу."
     ],
     [
      "{o:На помощь}",
      "{g:Yes, please.}\nДа, пожалуйста.",
      "{r:No, thanks.}\nНет, спасибо."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Can you have a map, please?",
    "good": "Can I have a map, please?",
    "why": "Просим дать *мне* — *Can I have…?*"
   },
   {
    "bad": "— Can I help you? — Yes, I can.",
    "good": "— Can I help you? — Yes, please.",
    "why": "На предложение помощи — *Yes, please* / *No, thanks*."
   },
   {
    "bad": "Can you to help me?",
    "good": "Can you help me?",
    "why": "После can — глагол без *to*."
   }
  ],
  "remember": "Нужно, чтобы *сделали* для тебя → Can {b:you} …? Хочешь что-то *получить* → Can {b:I have} …? Хочешь *помочь сам* → Can {o:I} …?",
  "note": "Просьба звучит вежливо с *please*: Can you open the door, please?",
  "examples": [
   {
    "en": "Can you help me with my suitcase, please?",
    "ru": "Помоги мне, пожалуйста, с чемоданом."
   },
   {
    "en": "Can I have an ice cream, please? — Here you are.",
    "ru": "Можно мне мороженое? — Вот, пожалуйста."
   },
   {
    "en": "Can I help you? — Yes, please. I'm looking for the beach.",
    "ru": "Вам помочь? — Да, пожалуйста. Я ищу пляж."
   },
   {
    "en": "Can I carry your bag, Grandma? — Oh, thank you!",
    "ru": "Бабушка, давай я понесу твою сумку? — Ой, спасибо!"
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Просьба или помощь?",
   "say": "Разложи фразы по столбикам.",
   "hint": "Кто будет действовать? Делает другой человек или нам что-то дают — это просьба. Делаю я для другого — это помощь.",
   "items": [
    {
     "cols": [
      "*Просьба*: сделай / дай мне",
      "*Предлагаю помощь*: давай я"
     ],
     "why": "Can you …? и Can I have …? — просьбы. Can I + другой глагол — предлагаем помощь.",
     "cards": [
      {
       "t": "Can you open the door, please?",
       "c": 0,
       "why": "Просим человека что-то сделать (открыть дверь) — *Can you…?*"
      },
      {
       "t": "Can I have some water, please?",
       "c": 0,
       "why": "Просим дать нам (воду) — *Can I have…?* Это просьба, хотя в ней I."
      },
      {
       "t": "Can you pass me the salt, please?",
       "c": 0,
       "why": "Просим человека что-то сделать (передать соль) — *Can you…?*"
      },
      {
       "t": "Can I help you?",
       "c": 1,
       "why": "Сами предлагаем помощь («Вам помочь?») — *Can I…?*"
      },
      {
       "t": "Can I carry your suitcase?",
       "c": 1,
       "why": "Сами предлагаем помощь (понести чемодан) — *Can I…?*"
      },
      {
       "t": "Can I show you the way?",
       "c": 1,
       "why": "Сами предлагаем помощь (показать дорогу) — *Can I…?*"
      }
     ],
     "retry": {
      "cols": [
       "*Просьба*: сделай / дай мне",
       "*Предлагаю помощь*: давай я"
      ],
      "why": "Can you …? и Can I have …? — просьбы. Can I + другой глагол — предлагаем помощь.",
      "cards": [
       {
        "t": "Can you close the window, please?",
        "c": 0,
        "why": "Просим человека что-то сделать (закрыть окно) — *Can you…?*"
       },
       {
        "t": "Can I have a sandwich, please?",
        "c": 0,
        "why": "Просим дать нам (бутерброд) — *Can I have…?* Это просьба, хотя в ней I."
       },
       {
        "t": "Can you take a photo of us, please?",
        "c": 0,
        "why": "Просим человека что-то сделать (сфотографировать нас) — *Can you…?*"
       },
       {
        "t": "Can I help you with your bags?",
        "c": 1,
        "why": "Сами предлагаем помощь (помочь с сумками) — *Can I…?*"
       },
       {
        "t": "Can I get you a drink?",
        "c": 1,
        "why": "Сами предлагаем помощь (принести попить) — *Can I…?*"
       },
       {
        "t": "Can I open the door for you?",
        "c": 1,
        "why": "Сами предлагаем помощь (открыть дверь для другого) — *Can I…?*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Попроси или предложи",
   "say": "Выбери, что встанет на место пропуска.",
   "hint": "Вещь для себя — *Can I have…?* Помогаешь сам — *Can I + глагол?* Просишь другого сделать — *Can you…?*",
   "items": [
    {
     "q": "— ___ a map of the town, please? — Here you are.",
     "opts": [
      {
       "t": "Can I have",
       "ok": true,
       "why": "Просим дать нам вещь: *Can I have…, please?*"
      },
      {
       "t": "Can you have",
       "why": "Так получится, будто вещь берёт себе собеседник. А нужна она нам: *Can I have…?*"
      },
      {
       "t": "Can I to have",
       "why": "После can глагол идёт без *to*: *Can I have…?*"
      }
     ],
     "retry": {
      "q": "— ___ a bottle of water, please? — Sure. Here you are.",
      "opts": [
       {
        "t": "Can I have",
        "ok": true,
        "why": "Просим дать нам вещь: *Can I have…, please?*"
       },
       {
        "t": "Can you have",
        "why": "Так получится, будто вещь берёт себе собеседник. А нужна она нам: *Can I have…?*"
       },
       {
        "t": "Can I to have",
        "why": "После can глагол идёт без *to*: *Can I have…?*"
       }
      ]
     }
    },
    {
     "q": "Your friend's bag is very heavy. You want to help: “___ carry your bag?”",
     "opts": [
      {
       "t": "Can I",
       "ok": true,
       "why": "Помогать хочешь ты сам — *Can I + глагол?*: «Давай я понесу твою сумку?»"
      },
      {
       "t": "Can you",
       "why": "Так ты просишь другого это сделать. А помогать хочешь ты: *Can I…?*"
      },
      {
       "t": "I can",
       "why": "Это утверждение «я могу». Предложение помощи — вопрос, *Can* идёт первым: *Can I…?*"
      }
     ],
     "retry": {
      "q": "A tourist looks lost. You want to help: “___ show you the way?”",
      "opts": [
       {
        "t": "Can I",
        "ok": true,
        "why": "Помогать хочешь ты сам — *Can I + глагол?*: «Давай я покажу вам дорогу?»"
       },
       {
        "t": "Can you",
        "why": "Так ты просишь другого это сделать. А помогать хочешь ты: *Can I…?*"
       },
       {
        "t": "I can",
        "why": "Это утверждение «я могу». Предложение помощи — вопрос, *Can* идёт первым: *Can I…?*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В туристическом центре",
   "say": "Выбери слова для каждой реплики с пропуском.",
   "hint": "Кто действует? Она помогает — *Can I…?* Тебе что-то дают — *Can I have…?* Просишь её сделать — *Can you…?*",
   "items": [
    {
     "names": [
      "Mrs Green",
      "Ben"
     ],
     "scene": "Бен заходит в туристический центр в Брайтоне. Там работает миссис Грин.",
     "lines": [
      {
       "who": 0,
       "t": "Hello! ___ help you?",
       "opts": [
        {
         "t": "Can I",
         "ok": true,
         "why": "Она предлагает помощь — *Can I help you?* «Чем вам помочь?»"
        },
        {
         "t": "Can you",
         "why": "«Can you help you» — так не говорят. Помогать предлагает она сама: *Can I help you?*"
        },
        {
         "t": "Do I can",
         "why": "С can вопрос строится без do: *Can I help you?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, ___. I'm on holiday here with my family.",
       "opts": [
        {
         "t": "please",
         "ok": true,
         "why": "На предложение помощи отвечаем *Yes, please.*"
        },
        {
         "t": "I can",
         "why": "Это ответ на вопрос «ты можешь?». На предложение помощи говорят *Yes, please.*"
        },
        {
         "t": "you can",
         "why": "Это ответ на просьбу о разрешении. На предложение помощи говорят *Yes, please.*"
        }
       ]
      },
      {
       "who": 1,
       "t": "___ a map of the town, please?",
       "opts": [
        {
         "t": "Can I have",
         "ok": true,
         "why": "Просим дать нам — *Can I have…, please?*"
        },
        {
         "t": "Can you have",
         "why": "Вещь нужна нам, а не собеседнику: *Can I have…?*"
        },
        {
         "t": "Can I give",
         "why": "Так получится «Можно я дам…?». А мы просим дать нам: *Can I have…?*"
        }
       ]
      },
      {
       "who": 0,
       "t": "Sure. Here you are."
      },
      {
       "who": 1,
       "t": "Thank you. And ___ show me the way to the beach?",
       "opts": [
        {
         "t": "can you",
         "ok": true,
         "why": "Просим собеседника что-то сделать (показать дорогу) — *can you…?*"
        },
        {
         "t": "can I",
         "why": "Так ты предлагаешь сделать это сам. А просишь её — *can you…?*"
        },
        {
         "t": "can you to",
         "why": "После can глагол идёт без *to*: *can you…?*"
        }
       ]
      },
      {
       "who": 0,
       "t": "Of course. Go straight on and turn left."
      }
     ],
     "why": "Помощь предлагают так: *Can I help you?* Ответ — *Yes, please.* Просим вещь: *Can I have…?* Просим сделать: *Can you…?*",
     "retry": {
      "names": [
       "Waitress",
       "Kate"
      ],
      "scene": "Кейт заходит в кафе у моря.",
      "lines": [
       {
        "who": 0,
        "t": "Hello! ___ help you?",
        "opts": [
         {
          "t": "Can I",
          "ok": true,
          "why": "Она предлагает помощь — *Can I help you?* «Чем вам помочь?»"
         },
         {
          "t": "Can you",
          "why": "«Can you help you» — так не говорят. Помогать предлагает она сама: *Can I help you?*"
         },
         {
          "t": "Do I can",
          "why": "С can вопрос строится без do: *Can I help you?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, ___. I'm very thirsty!",
        "opts": [
         {
          "t": "please",
          "ok": true,
          "why": "На предложение помощи отвечаем *Yes, please.*"
         },
         {
          "t": "I can",
          "why": "Это ответ на вопрос «ты можешь?». На предложение помощи говорят *Yes, please.*"
         },
         {
          "t": "you can",
          "why": "Это ответ на просьбу о разрешении. На предложение помощи говорят *Yes, please.*"
         }
        ]
       },
       {
        "who": 1,
        "t": "___ an orange juice, please?",
        "opts": [
         {
          "t": "Can I have",
          "ok": true,
          "why": "Просим дать нам — *Can I have…, please?*"
         },
         {
          "t": "Can you have",
          "why": "Вещь нужна нам, а не собеседнику: *Can I have…?*"
         },
         {
          "t": "Can I give",
          "why": "Так получится «Можно я дам…?». А мы просим дать нам: *Can I have…?*"
         }
        ]
       },
       {
        "who": 0,
        "t": "Sure. Here you are."
       },
       {
        "who": 1,
        "t": "Thanks. And ___ bring me a straw, please?",
        "opts": [
         {
          "t": "can you",
          "ok": true,
          "why": "Просим собеседника что-то сделать (принести трубочку) — *can you…?*"
         },
         {
          "t": "can I",
          "why": "Так ты предлагаешь сделать это сам. А просишь её — *can you…?*"
         },
         {
          "t": "can you to",
          "why": "После can глагол идёт без *to*: *can you…?*"
         }
        ]
       },
       {
        "who": 0,
        "t": "Of course. Here you are."
       }
      ],
      "why": "Помощь предлагают так: *Can I help you?* Ответ — *Yes, please.* Просим вещь: *Can I have…?* Просим сделать: *Can you…?*"
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "I или you?",
   "say": "Впиши I или you.",
   "hint": "Действует собеседник — *Can you…?* Вещь дают тебе — *Can I have…?* Помогаешь сам — *Can I…?*",
   "items": [
    {
     "q": "Can ___ help me with my homework, please?",
     "answers": [
      "you"
     ],
     "why": "Просим другого помочь — *Can you help me?*",
     "wrong": [
      {
       "a": [
        "I"
       ],
       "why": "«Can I help me» — так не говорят. Помогать должен собеседник: *Can you help me?*"
      }
     ],
     "other": "Подумай, кто будет действовать: ты сам (I) или собеседник (you).",
     "retry": {
      "q": "Can ___ open the door for me, please?",
      "answers": [
       "you"
      ],
      "why": "Просим другого открыть дверь — *Can you open…?*",
      "wrong": [
       {
        "a": [
         "I"
        ],
        "why": "Дверь открывает собеседник, для тебя (for me): *Can you open…?*"
       }
      ],
      "other": "Подумай, кто будет действовать: ты сам (I) или собеседник (you)."
     }
    },
    {
     "q": "Can ___ have a glass of water, please?",
     "answers": [
      "I"
     ],
     "why": "Просим дать нам воду — *Can I have…?*",
     "wrong": [
      {
       "a": [
        "you"
       ],
       "why": "Вода нужна тебе, а не собеседнику: *Can I have…?*"
      }
     ],
     "other": "Подумай, кто будет действовать: ты сам (I) или собеседник (you).",
     "retry": {
      "q": "Can ___ have a sandwich and a juice, please?",
      "answers": [
       "I"
      ],
      "why": "Просим дать нам еду — *Can I have…?*",
      "wrong": [
       {
        "a": [
         "you"
        ],
        "why": "Еда нужна тебе, а не собеседнику: *Can I have…?*"
       }
      ],
      "other": "Подумай, кто будет действовать: ты сам (I) или собеседник (you)."
     }
    },
    {
     "q": "Your bag looks heavy. Can ___ carry it for you?",
     "answers": [
      "I"
     ],
     "why": "Сам предлагаешь помочь — *Can I carry…?*",
     "wrong": [
      {
       "a": [
        "you"
       ],
       "why": "Так ты просишь его самого нести сумку. А помогаешь ты: *Can I carry…?*"
      }
     ],
     "other": "Подумай, кто будет действовать: ты сам (I) или собеседник (you).",
     "retry": {
      "q": "You look tired. Can ___ make you a cup of tea?",
      "answers": [
       "I"
      ],
      "why": "Сам предлагаешь помочь — *Can I make…?*",
      "wrong": [
       {
        "a": [
         "you"
        ],
        "why": "Так ты просишь его самого сделать чай. А помогаешь ты: *Can I make…?*"
       }
      ],
      "other": "Подумай, кто будет действовать: ты сам (I) или собеседник (you)."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что сказать?",
   "say": "Соедини ситуацию и фразу.",
   "hint": "Просишь сделать — *Can you…?* Просишь вещь — *Can I have…?* Предлагаешь помощь — *Can I…?*",
   "items": [
    {
     "pairs": [
      {
       "l": "Хочешь, чтобы друг открыл окно.",
       "r": "Can you open the window, please?",
       "why": "Просим друга сделать — *Can you open…?*"
      },
      {
       "l": "Хочешь попросить воды.",
       "r": "Can I have some water, please?",
       "why": "Просим дать нам — *Can I have…?*"
      },
      {
       "l": "Хочешь помочь бабушке с сумкой.",
       "r": "Can I carry your bag?",
       "why": "Сами предлагаем помочь — *Can I carry…?*"
      },
      {
       "l": "Видишь, что турист потерялся.",
       "r": "Can I help you?",
       "why": "Сами предлагаем помощь — *Can I help you?*"
      },
      {
       "l": "Хочешь, чтобы папа тебя сфотографировал.",
       "r": "Can you take a photo of me, please?",
       "why": "Просим папу сделать — *Can you take…?*"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Хочешь, чтобы мама закрыла дверь.",
        "r": "Can you close the door, please?",
        "why": "Просим маму сделать — *Can you close…?*"
       },
       {
        "l": "Хочешь попросить мороженое.",
        "r": "Can I have an ice cream, please?",
        "why": "Просим дать нам — *Can I have…?*"
       },
       {
        "l": "Хочешь помочь другу с чемоданом.",
        "r": "Can I carry your suitcase?",
        "why": "Сами предлагаем помочь — *Can I carry…?*"
       },
       {
        "l": "Видишь, что турист ищет дорогу.",
        "r": "Can I show you the way?",
        "why": "Сами предлагаем помочь — *Can I show…?*"
       },
       {
        "l": "Хочешь, чтобы брат передал тебе хлеб.",
        "r": "Can you pass me the bread, please?",
        "why": "Просим брата сделать — *Can you pass…?*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "О чём просят?",
   "hint": "Просьба сделать что-то — *Can you* + глагол. *Can I* + глагол — человек сам предлагает.",
   "items": [
    {
     "task": "Нажми на все действия (глаголы), которые мама просит сделать Тома.",
     "text": "Mum: Can you help me, Tom? Can you carry the bags to the car? Tom: Sure. Can I take the big one? Mum: And can you open the door, please?",
     "ok": [
      3,
      8,
      26
     ],
     "notes": {
      "18": "*Can I take…?* — это Том сам предлагает взять сумку. Мама его об этом не просит."
     },
     "why": "Мама просит: *Can you help / carry / open…?* А *Can I take…?* — предложение Тома.",
     "retry": {
      "task": "Нажми на все действия (глаголы), которые папа просит сделать Кейт.",
      "text": "Dad: Can you help me in the garden, Kate? Can you water the flowers? Kate: Sure, and can I bring you some lemonade? Dad: Yes, please. Can you close the gate, please?",
      "ok": [
       3,
       11,
       28
      ],
      "notes": {
       "19": "*Can I bring…?* — это Кейт сама предлагает принести лимонад. Папа её об этом не просит."
      },
      "why": "Папа просит: *Can you help / water / close…?* А *Can I bring…?* — предложение Кейт."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи вежливо",
   "say": "Напиши фразу целиком.",
   "hint": "Просишь сделать — *Can you + глагол…, please?* Просишь вещь — *Can I have…, please?*",
   "items": [
    {
     "src": "Help me!",
     "task": "Сделай из приказа вежливую просьбу: Can you …, please?",
     "answers": [
      "Can you help me, please?",
      "Can you help me?",
      "Can you please help me?"
     ],
     "why": "Вежливая просьба: *Can you help me, please?*",
     "wrong": [
      {
       "a": [
        "Can I help me, please?",
        "Can I help me?"
       ],
       "why": "Так ты предлагаешь сделать это сам. Просим другого — *Can you…?*"
      },
      {
       "a": [
        "Can you to help me, please?",
        "Can you to help me?"
       ],
       "why": "После can глагол без *to*: *Can you help me, please?*"
      }
     ],
     "other": "Начни с Can you, дальше глагол и остальные слова, в конце please.",
     "retry": {
      "src": "Open the window!",
      "task": "Сделай из приказа вежливую просьбу: Can you …, please?",
      "answers": [
       "Can you open the window, please?",
       "Can you open the window?",
       "Can you please open the window?"
      ],
      "why": "Вежливая просьба: *Can you open the window, please?*",
      "wrong": [
       {
        "a": [
         "Can I open the window, please?",
         "Can I open the window?"
        ],
        "why": "Так ты предлагаешь сделать это сам. Просим другого — *Can you…?*"
       },
       {
        "a": [
         "Can you to open the window, please?",
         "Can you to open the window?"
        ],
        "why": "После can глагол без *to*: *Can you open the window, please?*"
       }
      ],
      "other": "Начни с Can you, дальше глагол и остальные слова, в конце please."
     }
    },
    {
     "src": "Give me a map!",
     "task": "Попроси вещь вежливо: Can I have …, please?",
     "answers": [
      "Can I have a map, please?",
      "Can I have a map?",
      "Can you give me a map, please?"
     ],
     "why": "Просим вещь: *Can I have a map, please?*",
     "wrong": [
      {
       "a": [
        "Can you have a map, please?",
        "Can you have a map?"
       ],
       "why": "Вещь нужна тебе, а не собеседнику: *Can I have a map, please?*"
      },
      {
       "a": [
        "Can I to have a map, please?"
       ],
       "why": "После can глагол без *to*: *Can I have a map, please?*"
      }
     ],
     "other": "Начни с Can I have, дальше вещь, в конце please.",
     "retry": {
      "src": "Give me some water!",
      "task": "Попроси вещь вежливо: Can I have …, please?",
      "answers": [
       "Can I have some water, please?",
       "Can I have some water?",
       "Can you give me some water, please?"
      ],
      "why": "Просим вещь: *Can I have some water, please?*",
      "wrong": [
       {
        "a": [
         "Can you have some water, please?",
         "Can you have some water?"
        ],
        "why": "Вещь нужна тебе, а не собеседнику: *Can I have some water, please?*"
       },
       {
        "a": [
         "Can I to have some water, please?"
        ],
        "why": "После can глагол без *to*: *Can I have some water, please?*"
       }
      ],
      "other": "Начни с Can I have, дальше вещь, в конце please."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Подходит ли ответ?",
   "hint": "На просьбу — *Sure / Of course / Here you are / Sorry, I can't*. На предложение помощи — *Yes, please / No, thanks*.",
   "items": [
    {
     "q": "Правильно ли составлена фраза и подходит ли ответ?",
     "rows": [
      {
       "s": "— Can I help you? — Yes, please.",
       "ok": true,
       "why": "Всё верно: на предложение помощи — *Yes, please.*",
       "brief": "помощь → Yes, please."
      },
      {
       "s": "— Can I help you? — Yes, I can.",
       "ok": false,
       "why": "Тебе предлагают помощь — отвечают *Yes, please.* А «Yes, I can» значит «да, я могу».",
       "brief": "на помощь — Yes, please."
      },
      {
       "s": "— Can you pass me the salt, please? — Sure. Here you are.",
       "ok": true,
       "why": "Всё верно: на просьбу — *Sure. Here you are.*",
       "brief": "просьба → Sure / Here you are."
      },
      {
       "s": "Can you to help me, please?",
       "ok": false,
       "why": "После can глагол без to: *Can you help me, please?*",
       "brief": "без to: Can you help…"
      },
      {
       "s": "— Can I carry your bag? — No, thanks. It isn't heavy.",
       "ok": true,
       "why": "Всё верно: от помощи вежливо отказываются — *No, thanks.*",
       "brief": "отказ от помощи — No, thanks."
      },
      {
       "s": "Can you have a map, please?",
       "ok": false,
       "why": "Карта нужна тебе — *Can I have a map, please?*",
       "brief": "вещь для себя — Can I have."
      }
     ],
     "why": "Просьба: *Can you…? / Can I have…?* Помощь: *Can I…?* — ответ *Yes, please / No, thanks.*",
     "retry": {
      "q": "Правильно ли составлена фраза и подходит ли ответ?",
      "rows": [
       {
        "s": "— Can I carry your suitcase? — Yes, please.",
        "ok": true,
        "why": "Всё верно: на предложение помощи — *Yes, please.*",
        "brief": "помощь → Yes, please."
       },
       {
        "s": "— Can I show you the way? — Yes, you can.",
        "ok": false,
        "why": "Тебе предлагают помощь — отвечают *Yes, please.* «Yes, you can» — так разрешают.",
        "brief": "на помощь — Yes, please."
       },
       {
        "s": "— Can I have a sandwich, please? — Here you are.",
        "ok": true,
        "why": "Всё верно: просят вещь — *Here you are.*",
        "brief": "просят вещь → Here you are."
       },
       {
        "s": "Can you to open the door, please?",
        "ok": false,
        "why": "После can глагол без to: *Can you open the door, please?*",
        "brief": "без to: Can you open…"
       },
       {
        "s": "— Can I get you a drink? — No, thanks. I'm not thirsty.",
        "ok": true,
        "why": "Всё верно: от помощи вежливо отказываются — *No, thanks.*",
        "brief": "отказ — No, thanks."
       },
       {
        "s": "Can you have some water, please?",
        "ok": false,
        "why": "Вода нужна тебе — *Can I have some water, please?*",
        "brief": "вещь для себя — Can I have."
       }
      ],
      "why": "Просьба: *Can you…? / Can I have…?* Помощь: *Can I…?* — ответ *Yes, please / No, thanks.*"
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери фразу",
   "say": "Нажимай на слова по порядку.",
   "hint": "Просьба сделать — *Can you* + глагол. Предлагаешь помощь — *Can I* + глагол. Лишнее слово не бери.",
   "items": [
    {
     "ru": "Можешь передать мне соль, пожалуйста?",
     "words": [
      "can",
      "you",
      "pass",
      "me",
      "the",
      "salt",
      "please"
     ],
     "extra": [
      "I"
     ],
     "answer": "Can you pass me the salt, please?",
     "why": "Просим другого сделать: *Can you pass…?*",
     "wrong": [
      {
       "a": "you can pass me the salt please",
       "why": "Получилось утверждение «ты можешь передать». В вопросе *can* идёт первым: *Can you pass…?*"
      }
     ],
     "extraWhy": {
      "I": "Соль передаёт собеседник — *you*: *Can you pass me…?*"
     },
     "retry": {
      "ru": "Можешь закрыть окно, пожалуйста?",
      "words": [
       "can",
       "you",
       "close",
       "the",
       "window",
       "please"
      ],
      "extra": [
       "I"
      ],
      "answer": "Can you close the window, please?",
      "why": "Просим другого сделать: *Can you close…?*",
      "wrong": [
       {
        "a": "you can close the window please",
        "why": "Получилось утверждение «ты можешь закрыть». В вопросе *can* идёт первым: *Can you close…?*"
       }
      ],
      "extraWhy": {
       "I": "Окно закрывает собеседник — *you*: *Can you close…?*"
      },
      "alt": [
       "Can you please close the window?",
       "Please can you close the window?"
      ]
     },
     "alt": [
      "Can you please pass me the salt?",
      "Please can you pass me the salt?"
     ]
    },
    {
     "ru": "Давай я покажу тебе дорогу?",
     "words": [
      "can",
      "I",
      "show",
      "you",
      "the",
      "way"
     ],
     "extra": [
      "to"
     ],
     "answer": "Can I show you the way?",
     "why": "Предлагаем помощь: *Can I + глагол?*",
     "wrong": [
      {
       "a": "can you show I the way",
       "why": "Показывать дорогу будешь ты: *Can I show you the way?*"
      },
      {
       "a": "I can show you the way",
       "why": "Это утверждение «я могу показать». Предлагая помощь, спрашиваем: *Can I show…?*"
      }
     ],
     "extraWhy": {
      "to": "После can глагол без to: *Can I show…?*"
     },
     "retry": {
      "ru": "Давай я понесу твой чемодан?",
      "words": [
       "can",
       "I",
       "carry",
       "your",
       "suitcase"
      ],
      "extra": [
       "to"
      ],
      "answer": "Can I carry your suitcase?",
      "why": "Предлагаем помощь: *Can I + глагол?*",
      "wrong": [
       {
        "a": "I can carry your suitcase",
        "why": "Это утверждение «я могу понести». Предлагая помощь, спрашиваем: *Can I carry…?*"
       }
      ],
      "extraWhy": {
       "to": "После can глагол без to: *Can I carry…?*"
      }
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди и исправь ошибку",
   "say": "Нажми на слово с ошибкой и выбери правильное.",
   "hint": "Вещь для себя — *Can I have…?* На предложение помощи отвечают *Yes, please / No, thanks*.",
   "items": [
    {
     "s": "Can you have a glass of water, please?",
     "bad": 1,
     "fix": [
      "I"
     ],
     "opts": [
      "I",
      "me",
      "my"
     ],
     "why": "Вода нужна тебе — просим так: *Can I have…?*",
     "wrong": [
      {
       "a": [
        "me"
       ],
       "why": "*me* — «мне, меня», вопрос так не начинают. Нужно *I*: *Can I have…?*"
      },
      {
       "a": [
        "my"
       ],
       "why": "*my* — «мой», после него нужна вещь. Нужно *I*: *Can I have…?*"
      }
     ],
     "pick": {
      "2": "*have* — верно: Can I *have*… — «можно мне…». Ошибка в другом слове."
     },
     "retry": {
      "s": "Can you have an ice cream, please?",
      "bad": 1,
      "fix": [
       "I"
      ],
      "opts": [
       "I",
       "me",
       "my"
      ],
      "why": "Мороженое нужно тебе — просим так: *Can I have…?*",
      "wrong": [
       {
        "a": [
         "me"
        ],
        "why": "*me* — «мне, меня», вопрос так не начинают. Нужно *I*: *Can I have…?*"
       },
       {
        "a": [
         "my"
        ],
        "why": "*my* — «мой», после него нужна вещь. Нужно *I*: *Can I have…?*"
       }
      ],
      "pick": {
       "2": "*have* — верно: Can I *have*… — «можно мне…». Ошибка в другом слове."
      }
     }
    },
    {
     "s": "— Can I carry your bag? — No, please. It isn't heavy.",
     "bad": 8,
     "fix": [
      "thanks"
     ],
     "opts": [
      "thanks",
      "sorry",
      "you"
     ],
     "why": "От помощи вежливо отказываются так: *No, thanks.*",
     "wrong": [
      {
       "a": [
        "sorry"
       ],
       "why": "«No, sorry» — так отказывают в просьбе. От помощи отказываются: *No, thanks.*"
      },
      {
       "a": [
        "you"
       ],
       "why": "«No, you» — так не отвечают. Отказ от помощи: *No, thanks.*"
      }
     ],
     "pick": {
      "1": "*Can I carry…?* — верно: так предлагают помощь. Ошибка в ответе."
     },
     "retry": {
      "s": "— Can I open the window for you? — No, please. I'm cold.",
      "bad": 10,
      "fix": [
       "thanks"
      ],
      "opts": [
       "thanks",
       "sorry",
       "you"
      ],
      "why": "От помощи вежливо отказываются так: *No, thanks.*",
      "wrong": [
       {
        "a": [
         "sorry"
        ],
        "why": "«No, sorry» — так отказывают в просьбе. От помощи отказываются: *No, thanks.*"
       },
       {
        "a": [
         "you"
        ],
        "why": "«No, you» — так не отвечают. Отказ от помощи: *No, thanks.*"
       }
      ],
      "pick": {
       "1": "*Can I open…?* — верно: так предлагают помощь. Ошибка в ответе."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Просьба — сделать что-то для тебя или дать тебе вещь. Предложение помощи — *Can I* + глагол (help, carry, show).",
   "items": [
    {
     "q": "Три фразы — просьбы. Какая лишняя?",
     "cards": [
      {
       "t": "Can you open the door, please?",
       "why": "Просим открыть дверь — просьба. Подходит."
      },
      {
       "t": "Can I have a map, please?",
       "why": "Просим дать карту — просьба. Подходит."
      },
      {
       "t": "Can you help me, please?",
       "why": "Просим помочь — просьба. Подходит."
      },
      {
       "t": "Can I carry your bag?",
       "ok": true,
       "why": "Здесь человек сам предлагает помочь: «Давай я понесу?». Это не просьба — лишнее."
      }
     ],
     "why": "Can you…? и Can I have…? — просьбы. Can I carry…? — предложение помощи.",
     "retry": {
      "q": "Три фразы — просьбы. Какая лишняя?",
      "cards": [
       {
        "t": "Can you pass me the bread?",
        "why": "Просим передать хлеб — просьба. Подходит."
       },
       {
        "t": "Can I have some juice, please?",
        "why": "Просим дать сок — просьба. Подходит."
       },
       {
        "t": "Can you call a taxi for me?",
        "why": "Просим вызвать такси — просьба. Подходит."
       },
       {
        "t": "Can I help you?",
        "ok": true,
        "why": "Здесь человек сам предлагает помощь: «Вам помочь?». Это не просьба — лишнее."
       }
      ],
      "why": "Can you…? и Can I have…? — просьбы. Can I help you? — предложение помощи."
     }
    }
   ]
  }
 ]
};
