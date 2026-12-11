/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-will",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "Future Simple (will)",
 "title": "will: обещания, просьбы, угрозы",
 "video": "10+/Will (Future Simple) forms and meanings.mp4",
 "memo": {
  "rule": "{b:will} ({b:'ll}) + глагол — так говорят о будущем. А ещё так *обещают*, *просят* (Will you…?), *угрожают* и *предупреждают*.",
  "table": {
   "head": [
    "",
    "Как",
    "Пример"
   ],
   "rows": [
    [
     "Форма",
     "{b:will} / {b:'ll} + V\n(без to, без -s)",
     "She{b:'ll} call you tonight.\nОна позвонит тебе вечером."
    ],
    [
     "Обещание",
     "I{b:'ll} + V…\n(I promise)",
     "I{b:'ll} keep your secret, I promise.\nЯ сохраню твой секрет, обещаю."
    ],
    [
     "Просьба",
     "{p:Will you} + V…?",
     "{p:Will you} lend me your jacket?\nОдолжишь мне свою куртку?"
    ],
    [
     "Угроза",
     "…, or {b:I'll} + V\n(накажу *я*)",
     "Give it back, or {b:I'll} tell Mum!\nОтдай, а то я скажу маме!"
    ],
    [
     "Предупреж-\nдение",
     "…, or {b:you'll} + V\n(плохое случится *само*)",
     "Put on a coat, or {b:you'll} catch a cold.\nНадень пальто, а то простудишься."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "She will calls you tonight.",
    "good": "She will call you tonight.",
    "why": "После will — без *-s*."
   },
   {
    "bad": "I'll to be there, I promise.",
    "good": "I'll be there, I promise.",
    "why": "После will — без *to*."
   },
   {
    "bad": "Do you pass me the salt, please?",
    "good": "Will you pass me the salt, please?",
    "why": "Просьба — *Will you…?*"
   }
  ],
  "remember": "После {b:will} глагол всегда в начальной форме: will {b:help}, will {b:be} — без to, без -s, без -ing.",
  "note": "'ll — короткая форма will: I'll, you'll, he'll, she'll, we'll, they'll. В разговоре её говорят чаще.",
  "examples": [
   {
    "en": "I'll always be there for you, I promise.",
    "ru": "Я всегда буду рядом, обещаю."
   },
   {
    "en": "Will you help me choose a present for Mum?",
    "ru": "Поможешь мне выбрать подарок маме?"
   },
   {
    "en": "Stop teasing your sister, or I'll take your tablet away!",
    "ru": "Перестань дразнить сестру, или я заберу у тебя планшет! (угроза)"
   },
   {
    "en": "Don't forget your keys, or you'll be locked out.",
    "ru": "Не забудь ключи, а то не попадёшь домой. (предупреждение)"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "После *will / 'll* — глагол в начальной форме (без to, без -s, без -ing). Обещание — *I'll…, I promise*. Просьба — *Will you…?* Угроза и предупреждение — *…, or I'll / you'll…*",
   "items": [
    {
     "q": "Don't worry. ___ your secret, I promise.",
     "opts": [
      {
       "t": "I'll keep",
       "why": "Обещание: *I'll* + глагол в начальной форме — I'll keep.",
       "ok": true
      },
      {
       "t": "I'll keeps",
       "why": "После will ('ll) окончание -s не ставят: I'll *keep*."
      },
      {
       "t": "I'll to keep",
       "why": "После will ('ll) — без to: I'll *keep*."
      }
     ],
     "retry": {
      "q": "I know I was rude. ___ to Grandma, I promise.",
      "opts": [
       {
        "t": "I'll apologise",
        "why": "Обещание: *I'll* + глагол в начальной форме — I'll apologise.",
        "ok": true
       },
       {
        "t": "I'll apologises",
        "why": "После will ('ll) окончание -s не ставят: I'll *apologise*."
       },
       {
        "t": "I'll to apologise",
        "why": "После will ('ll) — без to: I'll *apologise*."
       }
      ]
     }
    },
    {
     "q": "Sam, ___ me carry these bags, please?",
     "opts": [
      {
       "t": "will you help",
       "why": "Просьба: *Will you* + глагол…? — «Поможешь донести сумки?»",
       "ok": true
      },
      {
       "t": "do you help",
       "why": "*Do you help…?* — вопрос о том, что человек делает обычно. Просят — *will you help…?*"
      },
      {
       "t": "you will help",
       "why": "В вопросе *will* стоит перед you: *will you help*."
      }
     ],
     "retry": {
      "q": "Emma, ___ the door for me, please?",
      "opts": [
       {
        "t": "will you open",
        "why": "Просьба: *Will you* + глагол…? — «Откроешь мне дверь?»",
        "ok": true
       },
       {
        "t": "do you open",
        "why": "*Do you open…?* — вопрос о том, что человек делает обычно. Просят — *will you open…?*"
       },
       {
        "t": "you will open",
        "why": "В вопросе *will* стоит перед you: *will you open*."
       }
      ]
     }
    },
    {
     "q": "Stop reading my messages, or I ___ Dad!",
     "opts": [
      {
       "t": "will tell",
       "why": "Угроза: «или я скажу папе» — *will* + глагол: will tell.",
       "ok": true
      },
      {
       "t": "tell",
       "why": "*I tell* — так говорят о том, что бывает обычно. Угроза — о будущем: *will tell*."
      },
      {
       "t": "will telling",
       "why": "После will -ing не ставят: will *tell*."
      }
     ],
     "retry": {
      "q": "Don't touch the oven, or you ___ yourself!",
      "opts": [
       {
        "t": "will burn",
        "why": "Предупреждение: «а то обожжёшься» — *will* + глагол: will burn.",
        "ok": true
       },
       {
        "t": "burn",
        "why": "*you burn* — так говорят о том, что бывает обычно. Предупреждение — о будущем: *will burn*."
       },
       {
        "t": "will burning",
        "why": "После will -ing не ставят: will *burn*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Обещание, просьба или угроза?",
   "say": "Разложи фразы по столбикам.",
   "hint": "Обещаешь — *I'll…, I promise*. Просишь — *Will you…?* Угроза — накажет *сам говорящий* (…or I'll…). Предупреждение — плохое случится *само* (…or you'll…).",
   "items": [
    {
     "cols": [
      "Обещание",
      "Просьба",
      "Угроза / предупреждение"
     ],
     "why": "I'll + V — обещание; Will you + V? — просьба; …, or I'll / you'll + V — угроза или предупреждение.",
     "cards": [
      {
       "t": "I'll call you as soon as I get home, I promise.",
       "c": 0,
       "why": "*I'll call…, I promise* — обещание."
      },
      {
       "t": "Will you pass me the salt, please?",
       "c": 1,
       "why": "*Will you pass…?* — просьба."
      },
      {
       "t": "Give me back my phone, or I'll tell Mum!",
       "c": 2,
       "why": "*…, or I'll tell Mum* — угроза."
      },
      {
       "t": "I'll always be there for you.",
       "c": 0,
       "why": "*I'll always be there* — обещание быть рядом."
      },
      {
       "t": "Will you walk the dog tonight?",
       "c": 1,
       "why": "*Will you walk…?* — просьба."
      },
      {
       "t": "Don't climb that tree, or you'll fall!",
       "c": 2,
       "why": "*…, or you'll fall* — предупреждение."
      }
     ],
     "retry": {
      "cols": [
       "Обещание",
       "Просьба",
       "Угроза / предупреждение"
      ],
      "why": "I'll + V — обещание; Will you + V? — просьба; …, or I'll / you'll + V — угроза или предупреждение.",
      "cards": [
       {
        "t": "I'll help you with the party, I promise.",
        "c": 0,
        "why": "*I'll help…, I promise* — обещание."
       },
       {
        "t": "Will you lend me your charger?",
        "c": 1,
        "why": "*Will you lend…?* — просьба."
       },
       {
        "t": "Stop teasing your sister, or I'll take your tablet away!",
        "c": 2,
        "why": "*…, or I'll take…* — угроза."
       },
       {
        "t": "I'll never forget your birthday again.",
        "c": 0,
        "why": "*I'll never forget* — обещание больше не забывать."
       },
       {
        "t": "Will you two stop arguing, please?",
        "c": 1,
        "why": "*Will you stop…?* — просьба."
       },
       {
        "t": "Wear a hat, or you'll get sunburnt.",
        "c": 2,
        "why": "*…, or you'll get sunburnt* — предупреждение."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши will + глагол из скобок. Короткую форму ('ll) тоже засчитаем.",
   "hint": "После *will / 'll* — глагол в начальной форме (без to, без -s, без -ing). Обещание — *I'll…, I promise*. Просьба — *Will you…?* Угроза и предупреждение — *…, or I'll / you'll…*",
   "items": [
    {
     "q": "I ___ (be) there for your birthday party, I promise.",
     "answers": [
      "will be",
      "'ll be"
     ],
     "why": "Обещание: *will* + be.",
     "wrong": [
      {
       "a": [
        "will am",
        "'ll am",
        "will is",
        "will are"
       ],
       "why": "После will — начальная форма *be*: will be."
      },
      {
       "a": [
        "will to be",
        "'ll to be"
       ],
       "why": "После will — без to: will *be*."
      },
      {
       "a": [
        "am",
        "be"
       ],
       "why": "Это обещание о будущем — нужен *will*: will be."
      }
     ],
     "other": "Нужно will be.",
     "retry": {
      "q": "Thanks for your help! I ___ (pay) you back tomorrow, I promise.",
      "answers": [
       "will pay",
       "'ll pay"
      ],
      "why": "Обещание: *will* + pay.",
      "wrong": [
       {
        "a": [
         "will pays",
         "'ll pays"
        ],
        "why": "После will -s не ставят: will *pay*."
       },
       {
        "a": [
         "will to pay",
         "'ll to pay"
        ],
        "why": "После will — без to: will *pay*."
       },
       {
        "a": [
         "pay",
         "paid"
        ],
        "why": "Это обещание на завтра — нужен *will*: will pay."
       }
      ],
      "other": "Нужно will pay."
     }
    },
    {
     "q": "___ (you / tell) Grandpa I'll be late, please?",
     "answers": [
      "Will you tell"
     ],
     "why": "Просьба: *Will you* + глагол…? — Will you tell…?",
     "wrong": [
      {
       "a": [
        "Do you tell"
       ],
       "why": "*Do you tell…?* — вопрос о том, что бывает обычно. Просьба — *Will you tell…?*"
      },
      {
       "a": [
        "You will tell"
       ],
       "why": "В вопросе will стоит первым: *Will you tell…?*"
      },
      {
       "a": [
        "Will you to tell",
        "Will you tells",
        "Will you telling"
       ],
       "why": "После will — глагол в начальной форме: Will you *tell*…?"
      }
     ],
     "other": "Просьба: Will you tell…?",
     "retry": {
      "q": "___ (you / look) after my cat this weekend, please?",
      "answers": [
       "Will you look"
      ],
      "why": "Просьба: *Will you* + глагол…? — Will you look after…?",
      "wrong": [
       {
        "a": [
         "Do you look"
        ],
        "why": "*Do you look after…?* — вопрос о том, что бывает обычно. Просьба — *Will you look after…?*"
       },
       {
        "a": [
         "You will look"
        ],
        "why": "В вопросе will стоит первым: *Will you look…?*"
       },
       {
        "a": [
         "Will you to look",
         "Will you looks",
         "Will you looking"
        ],
        "why": "После will — глагол в начальной форме: Will you *look*…?"
       }
      ],
      "other": "Просьба: Will you look after…?"
     }
    },
    {
     "q": "Leave your sister alone, or I ___ (send) you to your room!",
     "answers": [
      "will send",
      "'ll send"
     ],
     "why": "Угроза: «или я отправлю тебя в комнату» — *will send*.",
     "wrong": [
      {
       "a": [
        "send",
        "sent"
       ],
       "why": "Угроза — о будущем: *will send*."
      },
      {
       "a": [
        "will sends",
        "'ll sends"
       ],
       "why": "После will -s не ставят: will *send*."
      },
      {
       "a": [
        "will sending",
        "'ll sending"
       ],
       "why": "После will -ing не ставят: will *send*."
      }
     ],
     "other": "Нужно will send.",
     "retry": {
      "q": "Hold the rail, or you ___ (slip) on the stairs.",
      "answers": [
       "will slip",
       "'ll slip"
      ],
      "why": "Предупреждение: «а то поскользнёшься» — *will slip*.",
      "wrong": [
       {
        "a": [
         "slip",
         "slipped"
        ],
        "why": "Предупреждение — о будущем: *will slip*."
       },
       {
        "a": [
         "will slips",
         "'ll slips"
        ],
        "why": "После will -s не ставят: will *slip*."
       },
       {
        "a": [
         "will to slip",
         "'ll to slip"
        ],
        "why": "После will — без to: will *slip*."
       }
      ],
      "other": "Нужно will slip."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Платье для вечеринки",
   "hint": "После *will / 'll* — глагол в начальной форме (без to, без -s, без -ing). Обещание — *I'll…, I promise*. Просьба — *Will you…?* Угроза и предупреждение — *…, or I'll / you'll…*",
   "items": [
    {
     "names": [
      "Lily",
      "Mia"
     ],
     "scene": "Лили берёт у подруги Мии платье на вечеринку.",
     "lines": [
      {
       "who": 1,
       "t": "Here's my blue dress. Be careful with it, or I ___ never lend you anything again!",
       "opts": [
        {
         "t": "will",
         "why": "Угроза: «или я больше никогда ничего не одолжу» — *will* never lend.",
         "ok": true
        },
        {
         "t": "am",
         "why": "*am lend* — так не говорят. Угроза о будущем — *will* never lend."
        },
        {
         "t": "do",
         "why": "*do never lend* — так не говорят. Угроза о будущем — *will* never lend."
        }
       ]
      },
      {
       "who": 0,
       "t": "Don't worry! I ___ it back on Monday, I promise.",
       "opts": [
        {
         "t": "will bring",
         "why": "Обещание: *will* + глагол — will bring.",
         "ok": true
        },
        {
         "t": "bring",
         "why": "*I bring* — о том, что бывает обычно. Обещание о будущем — *will bring*."
        },
        {
         "t": "will to bring",
         "why": "После will — без to: will *bring*."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK. And ___ send me a photo of you in it?",
       "opts": [
        {
         "t": "will you",
         "why": "Просьба: *will you send…?* — «Пришлёшь мне фото?»",
         "ok": true
        },
        {
         "t": "do you",
         "why": "*do you send…?* — вопрос о том, что бывает обычно. Просьба — *will you…?*"
        },
        {
         "t": "are you",
         "why": "*are you send* — так не говорят. Просьба — *will you send…?*"
        }
       ]
      },
      {
       "who": 0,
       "t": "Of course!"
      },
      {
       "who": 1,
       "t": "And don't eat spaghetti in it, or you ___ it!",
       "opts": [
        {
         "t": "will ruin",
         "why": "Предупреждение: «а то испортишь» — *will ruin*.",
         "ok": true
        },
        {
         "t": "ruin",
         "why": "*you ruin* — о том, что бывает обычно. Предупреждение — о будущем: *will ruin*."
        },
        {
         "t": "will ruins",
         "why": "После will -s не ставят: will *ruin*."
        }
       ]
      }
     ],
     "why": "I'll never lend — угроза; I'll bring — обещание; Will you send? — просьба; you'll ruin it — предупреждение.",
     "retry": {
      "names": [
       "Harry",
       "Dad"
      ],
      "scene": "Гарри просит папу отвезти его к другу.",
      "lines": [
       {
        "who": 0,
        "t": "Dad, ___ drive me to Josh's house, please?",
        "opts": [
         {
          "t": "will you",
          "why": "Просьба: *will you drive…?* — «Отвезёшь меня?»",
          "ok": true
         },
         {
          "t": "do you",
          "why": "*do you drive…?* — вопрос о том, что бывает обычно. Просьба — *will you…?*"
         },
         {
          "t": "you will",
          "why": "В вопросе will стоит первым: *will you drive…?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "OK, but tidy your room first, or I ___ your phone for a week!",
        "opts": [
         {
          "t": "will take",
          "why": "Угроза: «или я заберу телефон» — *will take*.",
          "ok": true
         },
         {
          "t": "take",
          "why": "*I take* — о том, что бывает обычно. Угроза — о будущем: *will take*."
         },
         {
          "t": "will takes",
          "why": "После will -s не ставят: will *take*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Thanks, Dad! I ___ it right now, I promise.",
        "opts": [
         {
          "t": "will tidy",
          "why": "Обещание: *will* + глагол — will tidy.",
          "ok": true
         },
         {
          "t": "tidy",
          "why": "*I tidy* — о том, что бывает обычно. Обещание о будущем — *will tidy*."
         },
         {
          "t": "will tidying",
          "why": "После will -ing не ставят: will *tidy*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Good. And take a jacket, or you ___ cold.",
        "opts": [
         {
          "t": "will get",
          "why": "Предупреждение: «а то замёрзнешь» — *will get* cold.",
          "ok": true
         },
         {
          "t": "get",
          "why": "*you get* — о том, что бывает обычно. Предупреждение — о будущем: *will get*."
         },
         {
          "t": "will to get",
          "why": "После will — без to: will *get*."
         }
        ]
       }
      ],
      "why": "Will you drive me? — просьба; I'll take your phone — угроза; I'll tidy it — обещание; you'll get cold — предупреждение."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Зачем здесь will?",
   "say": "Соедини фразу с тем, что делает говорящий.",
   "hint": "Обещаешь — *I'll…, I promise*. Просишь — *Will you…?* Угроза — накажет *сам говорящий* (…or I'll…). Предупреждение — плохое случится *само* (…or you'll…).",
   "items": [
    {
     "pairs": [
      {
       "l": "I'll text you when I get there, I promise.",
       "r": "обещание",
       "why": "*I'll text…, I promise* — обещание написать."
      },
      {
       "l": "Will you keep an eye on my bag?",
       "r": "просьба",
       "why": "*Will you keep…?* — просьба присмотреть за сумкой."
      },
      {
       "l": "Read my diary again and I'll tell everyone your secret!",
       "r": "угроза",
       "why": "Накажет сам говорящий: *I'll tell* everyone — угроза."
      },
      {
       "l": "Don't forget your keys, or you'll be locked out.",
       "r": "предупреждение",
       "why": "Никто не наказывает — плохое случится само: *you'll be locked out*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I'll be nicer to my brother, I promise.",
        "r": "обещание",
        "why": "*I'll be nicer…, I promise* — обещание."
       },
       {
        "l": "Will you show me how to use this app?",
        "r": "просьба",
        "why": "*Will you show…?* — просьба показать."
       },
       {
        "l": "Do that again and I'll call your mum!",
        "r": "угроза",
        "why": "Накажет сам говорящий: *I'll call* your mum — угроза."
       },
       {
        "l": "Don't stay up too late, or you'll be tired tomorrow.",
        "r": "предупреждение",
        "why": "Плохое случится само: *you'll be tired* — предупреждение."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи с will",
   "say": "Переделай, как сказано. will и 'll засчитаем оба.",
   "hint": "После *will / 'll* — глагол в начальной форме (без to, без -s, без -ing). Обещание — *I'll…, I promise*. Просьба — *Will you…?* Угроза и предупреждение — *…, or I'll / you'll…*",
   "items": [
    {
     "src": "Help me with my homework. (Will you…?)",
     "task": "Сделай вежливой просьбой: Will you … ?",
     "answers": [
      "Will you help me with my homework?",
      "Will you help me with my homework, please?"
     ],
     "why": "Просьба: *Will you* + глагол…?",
     "wrong": [
      {
       "a": [
        "Do you help me with my homework?",
        "Do you help me with my homework, please?"
       ],
       "why": "Do you help…? — вопрос о том, что бывает обычно. Просьба — *Will you help…?*"
      },
      {
       "a": [
        "You will help me with my homework?",
        "You will help me with my homework, please?"
       ],
       "why": "В вопросе will стоит первым: *Will you help…?*"
      },
      {
       "a": [
        "Will you to help me with my homework?",
        "Will you helps me with my homework?"
       ],
       "why": "После will — глагол в начальной форме: Will you *help*…?"
      }
     ],
     "other": "Нужно: Will you help me with my homework?",
     "retry": {
      "src": "Close the window. (Will you…?)",
      "task": "Сделай вежливой просьбой: Will you … ?",
      "answers": [
       "Will you close the window?",
       "Will you close the window, please?"
      ],
      "why": "Просьба: *Will you* + глагол…?",
      "wrong": [
       {
        "a": [
         "Do you close the window?",
         "Do you close the window, please?"
        ],
        "why": "Do you close…? — вопрос о том, что бывает обычно. Просьба — *Will you close…?*"
       },
       {
        "a": [
         "You will close the window?",
         "You will close the window, please?"
        ],
        "why": "В вопросе will стоит первым: *Will you close…?*"
       },
       {
        "a": [
         "Will you to close the window?",
         "Will you closes the window?"
        ],
        "why": "После will — глагол в начальной форме: Will you *close*…?"
       }
      ],
      "other": "Нужно: Will you close the window?"
     }
    },
    {
     "src": "I promise to call you every day.",
     "task": "Пообещай по-другому: I'll … every day, I promise.",
     "answers": [
      "I'll call you every day, I promise.",
      "I will call you every day, I promise."
     ],
     "why": "Обещание: *I'll* + глагол…, I promise.",
     "wrong": [
      {
       "a": [
        "I'll to call you every day, I promise."
       ],
       "why": "После will ('ll) — без to: I'll *call*."
      },
      {
       "a": [
        "I call you every day, I promise."
       ],
       "why": "I call — о том, что бывает обычно. Обещание — *I'll call*."
      },
      {
       "a": [
        "I'll calling you every day, I promise."
       ],
       "why": "После will ('ll) -ing не ставят: I'll *call*."
      }
     ],
     "other": "Нужно: I'll call you every day, I promise.",
     "retry": {
      "src": "I promise to tidy my room tonight.",
      "task": "Пообещай по-другому: I'll … tonight, I promise.",
      "answers": [
       "I'll tidy my room tonight, I promise.",
       "I will tidy my room tonight, I promise."
      ],
      "why": "Обещание: *I'll* + глагол…, I promise.",
      "wrong": [
       {
        "a": [
         "I'll to tidy my room tonight, I promise."
        ],
        "why": "После will ('ll) — без to: I'll *tidy*."
       },
       {
        "a": [
         "I tidy my room tonight, I promise."
        ],
        "why": "I tidy — о том, что бывает обычно. Обещание — *I'll tidy*."
       },
       {
        "a": [
         "I'll tidies my room tonight, I promise."
        ],
        "why": "После will ('ll) -s не ставят: I'll *tidy*."
       }
      ],
      "other": "Нужно: I'll tidy my room tonight, I promise."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Угрозы и предупреждения",
   "hint": "Обещаешь — *I'll…, I promise*. Просишь — *Will you…?* Угроза — накажет *сам говорящий* (…or I'll…). Предупреждение — плохое случится *само* (…or you'll…).",
   "items": [
    {
     "task": "Нажми на глаголы после I'll / you'll в угрозах и предупреждениях (…, or I'll / you'll…).",
     "text": "Mum: Tom, will you turn off the TV, please? Do your homework now, or I'll cancel your football practice! And take an umbrella, or you'll get wet. Tom: OK, Mum. I'll do it now, I promise.",
     "ok": [
      15,
      25
     ],
     "notes": {
      "4": "*will you turn off…?* — это просьба, а не угроза.",
      "31": "*I'll do it now, I promise* — это обещание."
     },
     "why": "or I'll cancel — угроза; or you'll get wet — предупреждение. will you turn off? — просьба; I'll do it — обещание.",
     "retry": {
      "task": "Нажми на глаголы после I'll / you'll в угрозах и предупреждениях (…, or I'll / you'll…).",
      "text": "Dad: Will you feed the cat, Ella? Don't be rude to your brother, or I'll stop your pocket money! And don't run on the wet floor, or you'll fall. Ella: Fine. I'll feed her now, I promise.",
      "ok": [
       15,
       28
      ],
      "notes": {
       "3": "*Will you feed…?* — это просьба, а не угроза.",
       "32": "*I'll feed her now, I promise* — это обещание."
      },
      "why": "or I'll stop — угроза; or you'll fall — предупреждение. Will you feed? — просьба; I'll feed her — обещание."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "После *will / 'll* — глагол в начальной форме (без to, без -s, без -ing). Обещание — *I'll…, I promise*. Просьба — *Will you…?* Угроза и предупреждение — *…, or I'll / you'll…*",
   "items": [
    {
     "s": "I'll helps you with your project, I promise.",
     "bad": 1,
     "fix": [
      "help"
     ],
     "why": "После will ('ll) — глагол без -s: I'll *help*.",
     "wrong": [
      {
       "a": [
        "to help",
        "helping"
       ],
       "why": "После will ('ll) — просто начальная форма: I'll *help*."
      }
     ],
     "pick": {
      "0": "*I'll* — на месте: это обещание. Ошибка в следующем слове.",
      "7": "*I promise* — верно. Ошибка раньше."
     },
     "retry": {
      "s": "She'll calls you after school.",
      "bad": 1,
      "fix": [
       "call"
      ],
      "why": "После will ('ll) — глагол без -s: She'll *call*.",
      "wrong": [
       {
        "a": [
         "to call",
         "calling"
        ],
        "why": "После will ('ll) — просто начальная форма: She'll *call*."
       }
      ],
      "pick": {
       "0": "*She'll* — на месте. Ошибка в следующем слове."
      }
     }
    },
    {
     "s": "Do you pass me that book, please?",
     "bad": 0,
     "fix": [
      "Will",
      "Would",
      "Can",
      "Could"
     ],
     "why": "Просьба — *Will you* pass me that book, please? (Подойдёт и Would / Can / Could you…?)",
     "wrong": [
      {
       "a": [
        "Are",
        "Does"
       ],
       "why": "Просьба — *Will you…?*"
      }
     ],
     "pick": {
      "2": "*pass* — верно: после will you — начальная форма. Ошибка в первом слове."
     },
     "retry": {
      "s": "Do you carry this box for me, please?",
      "bad": 0,
      "fix": [
       "Will",
       "Would",
       "Can",
       "Could"
      ],
      "why": "Просьба — *Will you* carry this box for me, please? (Подойдёт и Would / Can / Could you…?)",
      "wrong": [
       {
        "a": [
         "Are",
         "Does"
        ],
        "why": "Просьба — *Will you…?*"
       }
      ],
      "pick": {
       "2": "*carry* — верно: после will you — начальная форма. Ошибка в первом слове."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "После *will / 'll* — глагол в начальной форме (без to, без -s, без -ing). Обещание — *I'll…, I promise*. Просьба — *Will you…?* Угроза и предупреждение — *…, or I'll / you'll…*",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "I'll keep your secret, I promise.",
       "ok": true,
       "why": "Обещание: I'll + keep. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "Will you to help me, please?",
       "ok": false,
       "why": "После will — без to: Will you *help* me, please?",
       "brief": "Нужно без to."
      },
      {
       "s": "Stop it, or I'll tell Dad!",
       "ok": true,
       "why": "Угроза: or I'll tell. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "Do you lend me your pen, please?",
       "ok": false,
       "why": "Просьба — *Will you lend* me your pen, please?",
       "brief": "Нужно Will you."
      },
      {
       "s": "Put on your coat, or you'll catch a cold.",
       "ok": true,
       "why": "Предупреждение: or you'll catch. Всё верно.",
       "brief": "Всё верно."
      }
     ],
     "why": "will + глагол в начальной форме; просьба — Will you…?",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "She'll call you tonight.",
        "ok": true,
        "why": "will + call. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "I'll texts you later.",
        "ok": false,
        "why": "После will -s не ставят: I'll *text* you later.",
        "brief": "Нужно text."
       },
       {
        "s": "Will you walk me home?",
        "ok": true,
        "why": "Просьба: Will you walk…? Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "Be careful, or you will to fall.",
        "ok": false,
        "why": "После will — без to: or you will *fall*.",
        "brief": "Нужно без to."
       },
       {
        "s": "Give it back, or I'll tell Mum!",
        "ok": true,
        "why": "Угроза: or I'll tell. Всё верно.",
        "brief": "Всё верно."
       }
      ],
      "why": "will + глагол в начальной форме; просьба — Will you…?"
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "После *will / 'll* — глагол в начальной форме (без to, без -s, без -ing). Обещание — *I'll…, I promise*. Просьба — *Will you…?* Угроза и предупреждение — *…, or I'll / you'll…*",
   "items": [
    {
     "ru": "Я позвоню тебе завтра, обещаю.",
     "words": [
      "I'll",
      "call",
      "you",
      "tomorrow,",
      "I",
      "promise."
     ],
     "extra": [
      "to"
     ],
     "answer": "I'll call you tomorrow, I promise.",
     "why": "Обещание: *I'll call* you tomorrow, I promise.",
     "extraWhy": {
      "to": "После will ('ll) — без to."
     },
     "other": "Начни с I'll call you …",
     "retry": {
      "ru": "Ты поможешь мне с ужином?",
      "words": [
       "Will",
       "you",
       "help",
       "me",
       "with",
       "dinner?"
      ],
      "extra": [
       "do"
      ],
      "answer": "Will you help me with dinner?",
      "why": "Просьба: *Will you help* me with dinner?",
      "extraWhy": {
       "do": "Просьба — Will you…? do здесь лишнее."
      },
      "other": "Начни с Will you …"
     }
    }
   ]
  }
 ]
};
