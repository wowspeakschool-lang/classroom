/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-will",
 "grade": 9,
 "group": "10+",
 "module": "Module 4 · Technology",
 "topic": "Future Simple (will)",
 "title": "will и shall: обещания и предложения",
 "video": "10+/Will (Future Simple) forms and meanings.mp4",
 "memo": {
  "rule": "*will* ('ll) + глагол — чтобы *пообещать*. *Shall I / we…?* — чтобы *предложить* помощь или *спросить совета*.",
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
     "She{b:'ll} help you.\nОна тебе поможет."
    ],
    [
     "Обещаю",
     "I{b:'ll} + V…, I promise.",
     "I{b:'ll} fix it tomorrow, I promise.\nЯ починю его завтра, обещаю."
    ],
    [
     "Предлагаю помощь",
     "{p:Shall I} + V?",
     "{p:Shall I} carry your bag?\nПонести твою сумку?"
    ],
    [
     "Предлагаю вместе",
     "{p:Shall we} + V?",
     "{p:Shall we} watch a film?\nДавай посмотрим фильм?"
    ],
    [
     "Прошу совета",
     "What / Where…\n{p:shall I / we} + V?",
     "What {p:shall I} buy her?\nЧто мне ей купить?"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "He will helps you.",
    "good": "He will help you.",
    "why": "После will — глагол без *-s*."
   },
   {
    "bad": "I will to call you tonight.",
    "good": "I'll call you tonight.",
    "why": "После will — без *to*."
   },
   {
    "bad": "Will I open the window?",
    "good": "Shall I open the window?",
    "why": "Предлагаешь помощь — *Shall I…?*"
   }
  ],
  "remember": "Обещаем — {b:I'll + V}. Предлагаем помощь, что-то сделать вместе или просим совета — {p:Shall I / we + V?}",
  "note": "*shall* — только с I и we. 'll = will: I'll, you'll, he'll, she'll, it'll, we'll, they'll. Ответ на Shall I…?: Yes, please. / No, thanks.",
  "examples": [
   {
    "en": "Don't worry, I'll send you the photos tonight.",
    "ru": "Не волнуйся, я пришлю тебе фото сегодня вечером."
   },
   {
    "en": "I promise I'll give your charger back tomorrow.",
    "ru": "Обещаю, я верну тебе зарядку завтра."
   },
   {
    "en": "Shall I turn on the computer for you?",
    "ru": "Включить тебе компьютер?"
   },
   {
    "en": "Shall we play a video game?",
    "ru": "Давай сыграем в видеоигру?"
   },
   {
    "en": "My phone is broken. What shall I do?",
    "ru": "У меня сломался телефон. Что мне делать?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Предлагаешь помощь — *Shall I…?* Предлагаешь сделать вместе — *Shall we…?* Обещаешь — *I'll + V* (без to, без -s).",
   "items": [
    {
     "q": "Your bag looks heavy. ___ carry it for you?",
     "opts": [
      {
       "t": "Shall I",
       "ok": true,
       "why": "Предлагаешь свою помощь — *Shall I carry it?* «Понести её?»"
      },
      {
       "t": "Will I",
       "why": "Предлагая помощь, говорят *Shall I…?*, а не Will I…?"
      },
      {
       "t": "Shall we",
       "why": "*Shall we* — «давай вместе». А нести сумку будешь ты один: *Shall I*."
      }
     ],
     "retry": {
      "q": "It's cold in here. ___ close the window?",
      "opts": [
       {
        "t": "Shall I",
        "ok": true,
        "why": "Предлагаешь свою помощь — *Shall I close the window?* «Закрыть окно?»"
       },
       {
        "t": "Will I",
        "why": "Предлагая помощь, говорят *Shall I…?*, а не Will I…?"
       },
       {
        "t": "Do I",
        "why": "*Do I…?* — вопрос о том, что ты обычно делаешь. Предложить помощь — *Shall I…?*"
       }
      ]
     }
    },
    {
     "q": "I'm sorry I broke your headphones. I ___ you new ones, I promise.",
     "opts": [
      {
       "t": "will buy",
       "ok": true,
       "why": "Обещание: *will* + глагол без изменений — will buy."
      },
      {
       "t": "will to buy",
       "why": "После *will* — без to: will buy."
      },
      {
       "t": "buy",
       "why": "*I buy* — это про то, что делаю обычно. Обещание — *I'll buy*."
      }
     ],
     "retry": {
      "q": "Don't worry, I ___ your laptop back on Monday, I promise.",
      "opts": [
       {
        "t": "will bring",
        "ok": true,
        "why": "Обещание: *will* + глагол без изменений — will bring."
       },
       {
        "t": "will to bring",
        "why": "После *will* — без to: will bring."
       },
       {
        "t": "will brought",
        "why": "После *will* — начальная форма глагола: bring, а не brought."
       }
      ]
     }
    },
    {
     "q": "We're bored. ___ go to the computer club?",
     "opts": [
      {
       "t": "Shall we",
       "ok": true,
       "why": "Предлагаешь сделать что-то вместе — *Shall we go…?* «Давай сходим?»"
      },
      {
       "t": "Will we",
       "why": "Предлагая что-то сделать вместе, говорят *Shall we…?*"
      },
      {
       "t": "Shall I",
       "why": "*Shall I* — «мне сделать?». Идти собираетесь вместе: *Shall we*."
      }
     ],
     "retry": {
      "q": "I don't know what to get Mum for her birthday. What ___ buy her?",
      "opts": [
       {
        "t": "shall I",
        "ok": true,
        "why": "Просишь совета — *What shall I buy her?* «Что мне ей купить?»"
       },
       {
        "t": "will I",
        "why": "Просьба о совете — *What shall I…?*, а не will I."
       },
       {
        "t": "I shall",
        "why": "В вопросе *shall* стоит перед I: What *shall I* buy?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши will или shall",
   "say": "Впиши will ('ll) + глагол из скобок или Shall / shall.",
   "hint": "Обещание — *will / 'll* + глагол без to и без -s. Предложение помощи, «давай вместе» или просьба о совете — *shall* (только с I и we).",
   "items": [
    {
     "q": "Thanks for lending me your game. I ___ (give) it back on Friday, I promise.",
     "answers": [
      "will give",
      "'ll give"
     ],
     "why": "Обещание: *will* + глагол без изменений — will give.",
     "wrong": [
      {
       "a": [
        "will gives",
        "'ll gives"
       ],
       "why": "После will — без -s: will give."
      },
      {
       "a": [
        "will to give",
        "'ll to give"
       ],
       "why": "После will — без to: will give."
      },
      {
       "a": [
        "give"
       ],
       "why": "Обещание о будущем — *I'll give*."
      }
     ],
     "other": "Обещание: will ('ll) + глагол.",
     "retry": {
      "q": "I ___ (phone) you as soon as I get home, I promise.",
      "answers": [
       "will phone",
       "'ll phone"
      ],
      "why": "Обещание: *will* + глагол без изменений — will phone.",
      "wrong": [
       {
        "a": [
         "will phones",
         "'ll phones"
        ],
        "why": "После will — без -s: will phone."
       },
       {
        "a": [
         "will to phone",
         "'ll to phone"
        ],
        "why": "После will — без to: will phone."
       },
       {
        "a": [
         "phone"
        ],
        "why": "Обещание о будущем — *I'll phone*."
       }
      ],
      "other": "Обещание: will ('ll) + глагол."
     }
    },
    {
     "q": "___ I help you with your project?",
     "answers": [
      "Shall"
     ],
     "why": "Предлагаешь помощь — *Shall I help you?*",
     "wrong": [
      {
       "a": [
        "Will"
       ],
       "why": "Предлагая помощь, говорят *Shall I…?*, а не Will I…?"
      },
      {
       "a": [
        "Do"
       ],
       "why": "*Do I help…?* — вопрос о привычке. Предложить помощь — *Shall I…?*"
      }
     ],
     "other": "Предложение помощи — Shall I…?",
     "retry": {
      "q": "___ we meet at the cinema at six?",
      "answers": [
       "Shall"
      ],
      "why": "Предлагаешь сделать вместе — *Shall we meet…?*",
      "wrong": [
       {
        "a": [
         "Will"
        ],
        "why": "Предлагая сделать что-то вместе, говорят *Shall we…?*"
       },
       {
        "a": [
         "Do"
        ],
        "why": "*Do we meet…?* — вопрос о привычке. Предложить встретиться — *Shall we…?*"
       }
      ],
      "other": "«Давай…?» — Shall we…?"
     }
    },
    {
     "q": "I can't decide which phone to buy. Which one ___ I choose?",
     "answers": [
      "shall"
     ],
     "why": "Просишь совета — *Which one shall I choose?*",
     "wrong": [
      {
       "a": [
        "will"
       ],
       "why": "Просьба о совете — *shall I*, а не will I."
      }
     ],
     "other": "Просьба о совете — shall I…?",
     "retry": {
      "q": "We're lost! Where ___ we go now?",
      "answers": [
       "shall"
      ],
      "why": "Просите совета — *Where shall we go now?*",
      "wrong": [
       {
        "a": [
         "will"
        ],
        "why": "Просьба о совете — *shall we*, а не will we."
       }
      ],
      "other": "Просьба о совете — shall we…?"
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что ответишь?",
   "say": "Подбери подходящую реплику к каждой ситуации.",
   "hint": "Кому-то тяжело или неудобно — *Shall I…?* Скучно — *Shall we…?* Просят что-то не забыть — обещание *I'll…, I promise*.",
   "items": [
    {
     "pairs": [
      {
       "l": "This box is really heavy!",
       "r": "Shall I help you carry it?",
       "why": "Тяжело — предлагаешь помощь: *Shall I help…?*"
      },
      {
       "l": "I'm bored. Any ideas?",
       "r": "Shall we go to the cinema?",
       "why": "Скучно — предлагаешь что-то вместе: *Shall we go…?*"
      },
      {
       "l": "Don't forget to bring my charger back!",
       "r": "I'll bring it tomorrow, I promise.",
       "why": "Просят не забыть — обещаешь: *I'll bring it…*"
      },
      {
       "l": "It's getting dark in here.",
       "r": "Shall I turn on the light?",
       "why": "Темно — предлагаешь помощь: *Shall I turn on the light?*"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I can't open this jar!",
        "r": "Shall I try?",
        "why": "Не получается — предлагаешь помощь: *Shall I try?*"
       },
       {
        "l": "It's a sunny day today.",
        "r": "Shall we go for a bike ride?",
        "why": "Хорошая погода — предлагаешь что-то вместе: *Shall we go…?*"
       },
       {
        "l": "Please don't be late tomorrow.",
        "r": "I'll be on time, I promise.",
        "why": "Просят не опаздывать — обещаешь: *I'll be on time*."
       },
       {
        "l": "I've got so much maths homework!",
        "r": "Shall I explain the difficult tasks?",
        "why": "Много домашки — предлагаешь помощь: *Shall I explain…?*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Компьютер сломался!",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "Совет — *What shall I…?* Помощь — *Shall I…?* Вместе — *Shall we…?* Обещание — *I'll + V*.",
   "items": [
    {
     "names": [
      "Polly",
      "Max"
     ],
     "scene": "У Полли сломался ноутбук, а завтра сдавать проект.",
     "lines": [
      {
       "who": 0,
       "t": "My laptop has crashed and my project is due tomorrow! What ___ do?",
       "opts": [
        {
         "t": "shall I",
         "ok": true,
         "why": "Просишь совета — *What shall I do?* «Что мне делать?»"
        },
        {
         "t": "will I",
         "why": "Просьба о совете — *shall I*, а не will I."
        },
        {
         "t": "I shall",
         "why": "В вопросе *shall* стоит перед I: What *shall I* do?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Don't panic. ___ have a look at it?",
       "opts": [
        {
         "t": "Shall I",
         "ok": true,
         "why": "Предлагаешь помощь — *Shall I have a look?* «Посмотреть его?»"
        },
        {
         "t": "Will I",
         "why": "Предлагая помощь, говорят *Shall I…?*"
        },
        {
         "t": "Do I",
         "why": "*Do I…?* — вопрос о привычке. Предложить помощь — *Shall I…?*"
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes, please! You're a genius with computers."
      },
      {
       "who": 1,
       "t": "OK. I ___ it this evening, I promise.",
       "opts": [
        {
         "t": "will fix",
         "ok": true,
         "why": "Обещание: *will* + глагол — will fix."
        },
        {
         "t": "will fixes",
         "why": "После will — без -s: will fix."
        },
        {
         "t": "will to fix",
         "why": "После will — без to: will fix."
        }
       ]
      },
      {
       "who": 0,
       "t": "Thank you! ___ meet at the library after school?",
       "opts": [
        {
         "t": "Shall we",
         "ok": true,
         "why": "Предлагаешь встретиться вместе — *Shall we meet…?*"
        },
        {
         "t": "Will we",
         "why": "Предлагая сделать что-то вместе, говорят *Shall we…?*"
        },
        {
         "t": "Shall I",
         "why": "Встречаются вдвоём — *Shall we*, а не Shall I."
        }
       ]
      }
     ],
     "why": "What shall I do? — совет; Shall I…? — помощь; I'll fix — обещание; Shall we…? — вместе.",
     "retry": {
      "names": [
       "Ivan",
       "Grace"
      ],
      "scene": "Брат и сестра планируют сюрприз на день рождения бабушки.",
      "lines": [
       {
        "who": 0,
        "t": "It's Grandma's birthday on Sunday. What ___ buy her?",
        "opts": [
         {
          "t": "shall we",
          "ok": true,
          "why": "Просите совета вдвоём — *What shall we buy her?*"
         },
         {
          "t": "will we",
          "why": "Просьба о совете — *shall we*, а не will we."
         },
         {
          "t": "we shall",
          "why": "В вопросе *shall* стоит перед we: What *shall we* buy?"
         }
        ]
       },
       {
        "who": 1,
        "t": "She has an old tablet. ___ show her how to make video calls?",
        "opts": [
         {
          "t": "Shall I",
          "ok": true,
          "why": "Предлагаешь, что сделаешь сам, — *Shall I show her…?*"
         },
         {
          "t": "Will I",
          "why": "Предлагая, что сделаешь сам, говорят *Shall I…?*"
         },
         {
          "t": "Do I",
          "why": "*Do I…?* — вопрос о привычке. Предложить — *Shall I…?*"
         }
        ]
       },
       {
        "who": 0,
        "t": "Great idea! And I ___ a cake, I promise.",
        "opts": [
         {
          "t": "will bake",
          "ok": true,
          "why": "Обещание: *will* + глагол — will bake."
         },
         {
          "t": "will baking",
          "why": "После will — начальная форма без -ing: will bake."
         },
         {
          "t": "will to bake",
          "why": "После will — без to: will bake."
         }
        ]
       },
       {
        "who": 1,
        "t": "Perfect! ___ tell Mum about our plan?",
        "opts": [
         {
          "t": "Shall we",
          "ok": true,
          "why": "Предлагаешь сделать вместе — *Shall we tell Mum?*"
         },
         {
          "t": "Will we",
          "why": "Предлагая сделать что-то вместе, говорят *Shall we…?*"
         },
         {
          "t": "Are we",
          "why": "После *Are we* нужен другой глагол (telling). Предложить — *Shall we tell…?*"
         }
        ]
       }
      ],
      "why": "What shall we buy? — совет; Shall I…? — предлагаю сам; I'll bake — обещание; Shall we…? — вместе."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Обещание, предложение или совет?",
   "say": "Разложи фразы по столбикам.",
   "hint": "*I'll…* — обещание. *Shall I / we + V?* — предложение. *What / Where / Which… shall I / we…?* — просьба о совете.",
   "items": [
    {
     "cols": [
      "Обещаю",
      "Предлагаю",
      "Прошу совета"
     ],
     "why": "I'll… — обещание; Shall I / we…? — предложение; What / Where… shall…? — просьба о совете.",
     "cards": [
      {
       "t": "I'll pay you back on Monday, I promise.",
       "c": 0,
       "why": "*I'll pay you back* — обещание вернуть деньги."
      },
      {
       "t": "Shall I make you a sandwich?",
       "c": 1,
       "why": "*Shall I…?* — предлагаешь помощь."
      },
      {
       "t": "What shall I say to her?",
       "c": 2,
       "why": "*What shall I…?* — просишь совета."
      },
      {
       "t": "I'll never tell anyone your password.",
       "c": 0,
       "why": "*I'll never tell* — обещание никому не говорить."
      },
      {
       "t": "Shall we try the new café?",
       "c": 1,
       "why": "*Shall we…?* — предлагаешь сделать вместе."
      },
      {
       "t": "Where shall we put the new printer?",
       "c": 2,
       "why": "*Where shall we…?* — просите совета."
      }
     ],
     "retry": {
      "cols": [
       "Обещаю",
       "Предлагаю",
       "Прошу совета"
      ],
      "why": "I'll… — обещание; Shall I / we…? — предложение; What / Which… shall…? — просьба о совете.",
      "cards": [
       {
        "t": "I'll text you when I arrive, I promise.",
        "c": 0,
        "why": "*I'll text you* — обещание написать."
       },
       {
        "t": "Shall I open the door for you?",
        "c": 1,
        "why": "*Shall I…?* — предлагаешь помощь."
       },
       {
        "t": "Which laptop shall I buy?",
        "c": 2,
        "why": "*Which… shall I…?* — просишь совета."
       },
       {
        "t": "I'll always help you with your homework.",
        "c": 0,
        "why": "*I'll always help* — обещание помогать."
       },
       {
        "t": "Shall we watch the film tonight?",
        "c": 1,
        "why": "*Shall we…?* — предлагаешь сделать вместе."
       },
       {
        "t": "What shall we do with our old phones?",
        "c": 2,
        "why": "*What shall we…?* — просите совета."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши фразу так, как сказано в задании.",
   "hint": "Do you want me to + V? → *Shall I + V?* Let's + V. → *Shall we + V?* I promise to + V. → *I'll + V…, I promise.*",
   "items": [
    {
     "src": "Do you want me to carry your bag?",
     "task": "Предложи помощь с *Shall I…?*",
     "answers": [
      "Shall I carry your bag?"
     ],
     "why": "Предложение помощи: *Shall I* + глагол без to.",
     "wrong": [
      {
       "a": [
        "Will I carry your bag?"
       ],
       "why": "Предлагая помощь, говорят *Shall I…?*"
      },
      {
       "a": [
        "Shall I to carry your bag?"
       ],
       "why": "После *shall* — без to: Shall I carry…?"
      }
     ],
     "other": "Схема: Shall I carry your bag?",
     "retry": {
      "src": "Do you want me to switch on the projector?",
      "task": "Предложи помощь с *Shall I…?*",
      "answers": [
       "Shall I switch on the projector?",
       "Shall I switch the projector on?"
      ],
      "why": "Предложение помощи: *Shall I* + глагол без to.",
      "wrong": [
       {
        "a": [
         "Will I switch on the projector?"
        ],
        "why": "Предлагая помощь, говорят *Shall I…?*"
       },
       {
        "a": [
         "Shall I to switch on the projector?"
        ],
        "why": "После *shall* — без to: Shall I switch…?"
       }
      ],
      "other": "Схема: Shall I switch on the projector?"
     }
    },
    {
     "src": "Let's go to the tech fair on Saturday.",
     "task": "Предложи с *Shall we…?*",
     "answers": [
      "Shall we go to the tech fair on Saturday?"
     ],
     "why": "«Давай…?» — *Shall we* + глагол.",
     "wrong": [
      {
       "a": [
        "Will we go to the tech fair on Saturday?"
       ],
       "why": "Предлагая сделать вместе, говорят *Shall we…?*"
      },
      {
       "a": [
        "Shall we to go to the tech fair on Saturday?"
       ],
       "why": "После *shall* — без to: Shall we go…?"
      }
     ],
     "other": "Схема: Shall we go to the tech fair on Saturday?",
     "retry": {
      "src": "Let's order a pizza.",
      "task": "Предложи с *Shall we…?*",
      "answers": [
       "Shall we order a pizza?"
      ],
      "why": "«Давай…?» — *Shall we* + глагол.",
      "wrong": [
       {
        "a": [
         "Will we order a pizza?"
        ],
        "why": "Предлагая сделать вместе, говорят *Shall we…?*"
       },
       {
        "a": [
         "Shall we to order a pizza?"
        ],
        "why": "После *shall* — без to: Shall we order…?"
       }
      ],
      "other": "Схема: Shall we order a pizza?"
     }
    },
    {
     "src": "I promise to return your book tomorrow.",
     "task": "Пообещай по схеме *I'll …, I promise.*",
     "answers": [
      "I'll return your book tomorrow, I promise.",
      "I will return your book tomorrow, I promise."
     ],
     "why": "Обещание: *I'll* + глагол без изменений — I'll return.",
     "wrong": [
      {
       "a": [
        "I'll to return your book tomorrow, I promise.",
        "I will to return your book tomorrow, I promise."
       ],
       "why": "После will — без to: I'll return."
      },
      {
       "a": [
        "I'll returns your book tomorrow, I promise.",
        "I will returns your book tomorrow, I promise."
       ],
       "why": "После will — без -s: I'll return."
      }
     ],
     "other": "Схема: I'll return your book tomorrow, I promise.",
     "retry": {
      "src": "I promise to call you tonight.",
      "task": "Пообещай по схеме *I'll …, I promise.*",
      "answers": [
       "I'll call you tonight, I promise.",
       "I will call you tonight, I promise."
      ],
      "why": "Обещание: *I'll* + глагол без изменений — I'll call.",
      "wrong": [
       {
        "a": [
         "I'll to call you tonight, I promise.",
         "I will to call you tonight, I promise."
        ],
        "why": "После will — без to: I'll call."
       },
       {
        "a": [
         "I'll calls you tonight, I promise.",
         "I will calls you tonight, I promise."
        ],
        "why": "После will — без -s: I'll call."
       }
      ],
      "other": "Схема: I'll call you tonight, I promise."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*shall* — только с I и we. Обещание — *I'll + V*; *Shall we…?* — это предложение.",
   "items": [
    {
     "q": "В каком вопросе с shall ошибка?",
     "cards": [
      {
       "t": "Shall I to fix it?",
       "ok": true,
       "why": "После *shall* — глагол без to: Shall I *fix* it?"
      },
      {
       "t": "Shall I fix it?",
       "why": "Верно: *Shall I…?* — предлагаю помощь."
      },
      {
       "t": "Shall we start?",
       "why": "Верно: *Shall we…?* — предлагаю начать вместе."
      },
      {
       "t": "What shall I do?",
       "why": "Верно: *What shall I…?* — прошу совета."
      }
     ],
     "retry": {
      "q": "Какая фраза — НЕ обещание?",
      "cards": [
       {
        "t": "Shall we go out?",
        "ok": true,
        "why": "*Shall we…?* — предложение сделать что-то вместе, а не обещание."
       },
       {
        "t": "I'll call you, I promise.",
        "why": "*I'll call you* — обещание позвонить."
       },
       {
        "t": "I'll pay you back tomorrow.",
        "why": "*I'll pay you back* — обещание вернуть деньги."
       },
       {
        "t": "I'll help you with it, I promise.",
        "why": "*I'll help you* — обещание помочь."
       }
      ]
     },
     "why": "После *shall* — глагол без to: Shall I fix…?, Shall we start…?"
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "После will / shall — глагол без to, без -s и без -ing. Предлагаешь помощь — Shall I, а не Will I.",
   "items": [
    {
     "s": "He will helps you with the app.",
     "bad": 2,
     "pick": {
      "1": "*will* на месте. Ошибка в глаголе после него."
     },
     "fix": [
      "help"
     ],
     "why": "После will — глагол без -s: will *help*.",
     "wrong": [
      {
       "a": [
        "helping",
        "helped"
       ],
       "why": "После will — начальная форма: help."
      }
     ],
     "retry": {
      "s": "My sister will fixes your bike.",
      "bad": 3,
      "pick": {
       "2": "*will* на месте. Ошибка в глаголе после него."
      },
      "fix": [
       "fix"
      ],
      "why": "После will — глагол без -s: will *fix*.",
      "wrong": [
       {
        "a": [
         "fixing",
         "fixed"
        ],
        "why": "После will — начальная форма: fix."
       }
      ]
     }
    },
    {
     "s": "I'll sending you the link tonight.",
     "bad": 1,
     "pick": {
      "4": "*link* на месте. Ошибка в глаголе."
     },
     "fix": [
      "send"
     ],
     "why": "После 'll (will) — начальная форма: I'll *send*.",
     "wrong": [
      {
       "a": [
        "sends",
        "sent"
       ],
       "why": "После will — начальная форма: send."
      }
     ],
     "retry": {
      "s": "We'll bringing the projector tomorrow.",
      "bad": 1,
      "pick": {
       "3": "*projector* на месте. Ошибка в глаголе."
      },
      "fix": [
       "bring"
      ],
      "why": "После 'll (will) — начальная форма: We'll *bring*.",
      "wrong": [
       {
        "a": [
         "brings",
         "brought"
        ],
        "why": "После will — начальная форма: bring."
       }
      ]
     }
    },
    {
     "s": "Will I open the window for you?",
     "bad": 0,
     "pick": {
      "2": "*open* на месте. Ошибка в первом слове."
     },
     "fix": [
      "Shall"
     ],
     "why": "Предлагаешь помощь — *Shall I…?*",
     "wrong": [
      {
       "a": [
        "Do"
       ],
       "why": "*Do I…?* — вопрос о привычке. Предложить помощь — *Shall I…?*"
      }
     ],
     "retry": {
      "s": "Will I make you a cup of tea?",
      "bad": 0,
      "pick": {
       "2": "*make* на месте. Ошибка в первом слове."
      },
      "fix": [
       "Shall"
      ],
      "why": "Предлагаешь помощь — *Shall I…?*",
      "wrong": [
       {
        "a": [
         "Do"
        ],
        "why": "*Do I…?* — вопрос о привычке. Предложить — *Shall I…?*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "will / shall + глагол без to и без -s. Shall — с I и we, для предложений и советов.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I'll help you with your homework, I promise.",
       "ok": true,
       "why": "Всё верно: обещание — *I'll help*.",
       "brief": "I'll + V — обещание."
      },
      {
       "s": "Shall I to open the window?",
       "ok": false,
       "why": "После *shall* — без to: Shall I open the window?",
       "brief": "Без to: Shall I open?"
      },
      {
       "s": "Shall we go to the robotics club together?",
       "ok": true,
       "why": "Всё верно: *Shall we…?* — предложение вместе.",
       "brief": "Shall we + V?"
      },
      {
       "s": "She will calls you later.",
       "ok": false,
       "why": "После will — без -s: She will call you later.",
       "brief": "will call."
      },
      {
       "s": "What shall I do with this old laptop?",
       "ok": true,
       "why": "Всё верно: *What shall I…?* — просьба о совете.",
       "brief": "What shall I…? — совет."
      }
     ],
     "why": "will / shall + глагол без to и -s; Shall I / we…? — предложение или совет; I'll… — обещание.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "I'll bring your charger back tomorrow, I promise.",
        "ok": true,
        "why": "Всё верно: обещание — *I'll bring*.",
        "brief": "I'll + V — обещание."
       },
       {
        "s": "Will I carry your bag for you?",
        "ok": false,
        "why": "Предлагая помощь, говорят *Shall I carry…?*",
        "brief": "Shall I carry…?"
       },
       {
        "s": "Shall we meet after school?",
        "ok": true,
        "why": "Всё верно: *Shall we…?* — предложение вместе.",
        "brief": "Shall we + V?"
       },
       {
        "s": "He'll gives you the password.",
        "ok": false,
        "why": "После 'll — без -s: He'll give you the password.",
        "brief": "He'll give."
       },
       {
        "s": "Where shall I put these cables?",
        "ok": true,
        "why": "Всё верно: *Where shall I…?* — просьба о совете.",
        "brief": "Where shall I…? — совет."
       }
      ],
      "why": "will / shall + глагол без to и -s; Shall I / we…? — предложение или совет; I'll… — обещание."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Обещание: I'll + глагол…, I promise. Предложение: Shall we / I + глагол? Совет: What shall I + глагол?",
   "items": [
    {
     "ru": "Я помогу тебе с презентацией, обещаю.",
     "words": [
      "I'll",
      "help",
      "you",
      "with",
      "the",
      "presentation,",
      "I",
      "promise"
     ],
     "extra": [
      "to"
     ],
     "answer": "I'll help you with the presentation, I promise.",
     "why": "Обещание: *I'll* + глагол без to — I'll help.",
     "extraWhy": {
      "to": "После will ('ll) — без to: I'll help."
     },
     "wrong": [
      {
       "a": "I'll you help with the presentation, I promise.",
       "why": "Сразу после I'll — глагол: I'll help you."
      }
     ],
     "other": "Начни с I'll help you…",
     "retry": {
      "ru": "Я позвоню тебе вечером, обещаю.",
      "words": [
       "I'll",
       "call",
       "you",
       "this",
       "evening,",
       "I",
       "promise"
      ],
      "extra": [
       "to"
      ],
      "answer": "I'll call you this evening, I promise.",
      "why": "Обещание: *I'll* + глагол без to — I'll call.",
      "extraWhy": {
       "to": "После will ('ll) — без to: I'll call."
      },
      "wrong": [
       {
        "a": "I'll you call this evening, I promise.",
        "why": "Сразу после I'll — глагол: I'll call you."
       }
      ],
      "other": "Начни с I'll call you…",
      "alt": [
       "I promise I'll call you this evening."
      ]
     },
     "alt": [
      "I promise I'll help you with the presentation."
     ]
    },
    {
     "ru": "Давай поиграем в шахматы онлайн?",
     "words": [
      "shall",
      "we",
      "play",
      "chess",
      "online"
     ],
     "extra": [
      "will"
     ],
     "answer": "Shall we play chess online?",
     "why": "«Давай…?» — *Shall we* + глагол.",
     "extraWhy": {
      "will": "Предлагая сделать вместе, говорят *Shall we…?*, а не Will we…?"
     },
     "wrong": [
      {
       "a": "We shall play chess online?",
       "why": "В вопросе *Shall* стоит первым: Shall we play…?"
      }
     ],
     "other": "Начни с Shall we…",
     "retry": {
      "ru": "Что мне надеть на вечеринку?",
      "words": [
       "what",
       "shall",
       "I",
       "wear",
       "to",
       "the",
       "party"
      ],
      "extra": [
       "will"
      ],
      "answer": "What shall I wear to the party?",
      "why": "Просьба о совете — *What shall I* + глагол?",
      "extraWhy": {
       "will": "Просьба о совете — *shall I*, а не will I."
      },
      "wrong": [
       {
        "a": "What I shall wear to the party?",
        "why": "В вопросе *shall* стоит перед I: What shall I wear…?"
       }
      ],
      "other": "Начни с What shall I…"
     }
    }
   ]
  }
 ]
};
