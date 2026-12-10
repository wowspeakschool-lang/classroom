/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-will",
 "grade": 4,
 "group": "7-9",
 "module": "Module 8 · Places to go",
 "topic": "Future Simple (will)",
 "title": "Will: I'll help you!",
 "memo": {
  "rule": "*will* + глагол — это про *будущее*: «будет», «сделаю», «помогу». {b:will} одно для всех: I, she, we, they.",
  "table": {
   "head": [
    "Кто",
    "Полностью",
    "Коротко"
   ],
   "rows": [
    [
     "I",
     "I {b:will} help.\nЯ помогу.",
     "I{b:'ll} help."
    ],
    [
     "he / she / it",
     "She {b:will} swim.\nОна будет плавать.",
     "She{b:'ll} swim."
    ],
    [
     "we / you / they",
     "We {b:will} go.\nМы пойдём.",
     "We{b:'ll} go."
    ]
   ]
  },
  "tables": [
   {
    "title": "Когда говорим will",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{p:Думаю, так будет}",
      "It {b:will} be sunny tomorrow.\nЗавтра будет солнечно."
     ],
     [
      "{p:Обещаю}",
      "I{b:'ll} help you, Mum!\nЯ помогу тебе, мама!"
     ],
     [
      "{p:Решил прямо сейчас}",
      "It's cold. I{b:'ll} take my jacket.\nХолодно. Возьму куртку."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Lulu will swims.",
    "good": "Lulu will swim.",
    "why": "После *will* — глагол без -s."
   },
   {
    "bad": "I will to help you.",
    "good": "I will help you.",
    "why": "После *will* слово *to* не ставим."
   },
   {
    "bad": "He wills play.",
    "good": "He will play.",
    "why": "*will* не меняется: he will, she will."
   }
  ],
  "remember": "{b:will} + глагол *как в словаре*: will {g:be}, will {g:swim}, will {g:help}. Слова-подсказки: {o:tomorrow}, {o:next week}, {o:next year}, {o:soon}.",
  "note": "tomorrow — завтра · next week — на следующей неделе · next year — в следующем году · soon — скоро.",
  "examples": [
   {
    "en": "It will be hot tomorrow.",
    "ru": "Завтра будет жарко."
   },
   {
    "en": "Larry will be ten next year.",
    "ru": "В следующем году Ларри будет десять лет."
   },
   {
    "en": "I'll help you with the suitcase!",
    "ru": "Я помогу тебе с чемоданом!"
   },
   {
    "en": "It's raining. I'll take my umbrella.",
    "ru": "Идёт дождь. Возьму зонтик."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что ты сделаешь?",
   "say": "Соедини, что случилось, и что ты решил сделать.",
   "hint": "Решил прямо сейчас — говоришь *I'll* + действие. Подумай, что подходит к погоде или к тому, что случилось.",
   "items": [
    {
     "pairs": [
      {
       "l": "It's my friend's birthday.",
       "r": "I'll make him a card.",
       "why": "У друга день рождения — решаем сейчас: *I'll make* him a card — «Сделаю ему открытку»."
      },
      {
       "l": "It's raining.",
       "r": "I'll take my umbrella.",
       "why": "Идёт дождь — *I'll take* my umbrella — «Возьму зонтик»."
      },
      {
       "l": "I'm hungry.",
       "r": "I'll make a sandwich.",
       "why": "Хочу есть — *I'll make* a sandwich — «Сделаю бутерброд»."
      },
      {
       "l": "It's hot and sunny.",
       "r": "I'll put on my sunhat.",
       "why": "Жарко и солнечно — *I'll put on* my sunhat — «Надену панамку»."
      },
      {
       "l": "Mum has got a lot of bags.",
       "r": "I'll help her!",
       "why": "У мамы много сумок — *I'll help* her! — «Я ей помогу!»"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "It's snowing!",
        "r": "I'll make a snowman!",
        "why": "Идёт снег — *I'll make* a snowman! — «Слеплю снеговика!»"
       },
       {
        "l": "The cat is hungry.",
        "r": "I'll give it some milk.",
        "why": "Кошка хочет есть — *I'll give* it some milk — «Дам ей молока»."
       },
       {
        "l": "Grandma is ill.",
        "r": "I'll visit her.",
        "why": "Бабушка болеет — *I'll visit* her — «Навещу её»."
       },
       {
        "l": "It's very hot.",
        "r": "I'll go swimming.",
        "why": "Очень жарко — *I'll go* swimming — «Пойду купаться»."
       },
       {
        "l": "My friend is sad.",
        "r": "I'll play with him.",
        "why": "Друг грустит — *I'll play* with him — «Поиграю с ним»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Завтра — на море!",
   "say": "Выбери, что сказать в каждом пропуске.",
   "hint": "Про будущее — *will* + глагол как в словаре. *will* не меняется и без *to*. Коротко: I'll.",
   "items": [
    {
     "names": [
      "Lulu",
      "Mum"
     ],
     "scene": "Лулу и мама собирают чемодан. Завтра они едут на море!",
     "lines": [
      {
       "who": 1,
       "t": "We'll be at the sea tomorrow, Lulu!"
      },
      {
       "who": 0,
       "t": "Hooray! I think it ___ be hot.",
       "opts": [
        {
         "t": "will",
         "ok": true,
         "why": "Думаем, что так будет завтра, — *will be*: it will be hot."
        },
        {
         "t": "is",
         "why": "*is be* так не говорят. Про завтра — *will be*."
        },
        {
         "t": "wills",
         "why": "*will* не меняется — без -s: it *will* be hot."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes. Don't forget your sunhat!"
      },
      {
       "who": 0,
       "t": "OK, ___ take my sunhat and my sunglasses.",
       "opts": [
        {
         "t": "I'll",
         "ok": true,
         "why": "Лулу решила прямо сейчас — *I'll take* («возьму»)."
        },
        {
         "t": "I",
         "why": "*I take* — «я беру» вообще, обычно. Решила сейчас — *I'll take*."
        },
        {
         "t": "I'm",
         "why": "*I'm take* так не говорят. «Возьму» — *I'll take*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh no! I can't close the suitcase!"
      },
      {
       "who": 0,
       "t": "Don't worry, Mum. I ___ help you!",
       "opts": [
        {
         "t": "will",
         "ok": true,
         "why": "Лулу обещает — *I will help* you."
        },
        {
         "t": "will to",
         "why": "После *will* слово *to* не ставим: I will help."
        },
        {
         "t": "am",
         "why": "*I am help* так не говорят. «Помогу» — *I will help*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Thank you! Be good at the sea, Lulu."
      },
      {
       "who": 0,
       "t": "I ___ be good, Mum. I promise!",
       "opts": [
        {
         "t": "will",
         "ok": true,
         "why": "Это обещание — *I will be* good."
        },
        {
         "t": "am",
         "why": "*I am be* так не говорят. Обещаем — *I will be* good."
        }
       ]
      }
     ],
     "why": "Про будущее — *will* + глагол: it will be hot, I'll take, I will help. *will* одно для всех, без -s и без to.",
     "retry": {
      "names": [
       "Larry",
       "Dad"
      ],
      "scene": "Ларри и папа собираются в парк. Небо серое…",
      "lines": [
       {
        "who": 1,
        "t": "Look at the sky, Larry. It's grey."
       },
       {
        "who": 0,
        "t": "I think it ___ rain soon.",
        "opts": [
         {
          "t": "will",
          "ok": true,
          "why": "Думаем, что так будет скоро, — *will rain*."
         },
         {
          "t": "is",
          "why": "*is rain* так не говорят. Про будущее — *will rain*."
         },
         {
          "t": "wills",
          "why": "*will* не меняется — без -s: it *will* rain."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes. Take your jacket."
       },
       {
        "who": 0,
        "t": "OK, ___ take my jacket and my umbrella.",
        "opts": [
         {
          "t": "I'll",
          "ok": true,
          "why": "Ларри решил прямо сейчас — *I'll take* («возьму»)."
         },
         {
          "t": "I",
          "why": "*I take* — «я беру» вообще, обычно. Решил сейчас — *I'll take*."
         },
         {
          "t": "I'm",
          "why": "*I'm take* так не говорят. «Возьму» — *I'll take*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Oh! Where is my hat?"
       },
       {
        "who": 0,
        "t": "Don't worry, Dad. I ___ find it!",
        "opts": [
         {
          "t": "will",
          "ok": true,
          "why": "Ларри обещает — *I will find* it."
         },
         {
          "t": "will to",
          "why": "После *will* слово *to* не ставим: I will find it."
         },
         {
          "t": "am",
          "why": "*I am find* так не говорят. «Найду» — *I will find*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Thanks! Don't run in the park, Larry."
       },
       {
        "who": 0,
        "t": "OK, Dad. I ___ walk next to you. I promise!",
        "opts": [
         {
          "t": "will",
          "ok": true,
          "why": "Это обещание — *I will walk* next to you."
         },
         {
          "t": "am",
          "why": "*I am walk* так не говорят. Обещаем — *I will walk*."
         }
        ]
       }
      ],
      "why": "Про будущее — *will* + глагол: it will rain, I'll take, I will find. *will* одно для всех, без -s и без to."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Сначала кто, потом *will* (или *'ll*), потом действие как в словаре. Слово про время — в конце или в начале.",
   "items": [
    {
     "ru": "Завтра будет солнечно.",
     "words": [
      "It",
      "will",
      "be",
      "sunny",
      "tomorrow"
     ],
     "extra": [
      "is"
     ],
     "answer": "It will be sunny tomorrow.",
     "alt": [
      "Tomorrow it will be sunny."
     ],
     "why": "Про завтра — *will be*: It will be sunny tomorrow.",
     "wrong": [
      {
       "a": "It be will sunny tomorrow",
       "why": "Сначала *will*, потом действие: will *be*."
      }
     ],
     "extraWhy": {
      "is": "*is* — это «есть» сейчас. Про завтра — *will be*, а is не нужно."
     },
     "retry": {
      "ru": "В следующем году Ларри будет десять лет.",
      "words": [
       "Larry",
       "will",
       "be",
       "ten",
       "next",
       "year"
      ],
      "extra": [
       "is"
      ],
      "answer": "Larry will be ten next year.",
      "alt": [
       "Next year Larry will be ten."
      ],
      "why": "Про следующий год — *will be*: Larry will be ten next year.",
      "wrong": [
       {
        "a": "Larry be will ten next year",
        "why": "Сначала *will*, потом действие: will *be*."
       }
      ],
      "extraWhy": {
       "is": "*is* — это «есть» сейчас. Про следующий год — *will be*, а is не нужно."
      }
     }
    },
    {
     "ru": "Я помогу тебе с чемоданом.",
     "words": [
      "I'll",
      "help",
      "you",
      "with",
      "the",
      "suitcase"
     ],
     "extra": [
      "to"
     ],
     "answer": "I'll help you with the suitcase.",
     "why": "*I'll* + действие: I'll help you.",
     "wrong": [
      {
       "a": "I'll you help with the suitcase",
       "why": "Сразу после I'll — действие: I'll *help* you."
      }
     ],
     "extraWhy": {
      "to": "После *will* (I'll) слово *to* не ставим: I'll help."
     },
     "retry": {
      "ru": "Мы купим тебе мороженое.",
      "words": [
       "We'll",
       "buy",
       "you",
       "an",
       "ice",
       "cream"
      ],
      "extra": [
       "to"
      ],
      "answer": "We'll buy you an ice cream.",
      "why": "*We'll* + действие: We'll buy you an ice cream.",
      "wrong": [
       {
        "a": "We'll you buy an ice cream",
        "why": "Сразу после We'll — действие: We'll *buy* you."
       }
      ],
      "extraWhy": {
       "to": "После *will* (We'll) слово *to* не ставим: We'll buy."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Посмотри на слово сразу после *will*: оно должно быть как в словаре, без -s.",
   "items": [
    {
     "task": "Нажми на все слова с ошибкой.",
     "text": "Tomorrow it will be hot. Lulu will swims in the sea. Larry will plays beach volleyball. Chuckles will eat ice cream.",
     "ok": [
      7,
      13
     ],
     "notes": {
      "3": "*will be* — верно.",
      "7": "После will — без -s: Lulu will *swim*.",
      "13": "После will — без -s: Larry will *play*.",
      "18": "*will eat* — верно."
     },
     "why": "После *will* глагол не меняется: will swim, will play — без -s.",
     "retry": {
      "task": "Нажми на все слова с ошибкой.",
      "text": "Next week Grandma will visit us. She will makes a big cake. We will play games and Dad will takes a lot of photos.",
      "ok": [
       8,
       19
      ],
      "notes": {
       "4": "*will visit* — верно.",
       "8": "После will — без -s: She will *make*.",
       "14": "*will play* — верно.",
       "19": "После will — без -s: Dad will *take*."
      },
      "why": "После *will* глагол не меняется: will make, will take — без -s."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Будущее — то, что ещё *не* случилось: завтра, скоро, потом. Форма: will + глагол без -s.",
   "items": [
    {
     "q": "Какое слово НЕ про будущее?",
     "cards": [
      {
       "t": "tomorrow",
       "why": "*tomorrow* — «завтра». Это будущее."
      },
      {
       "t": "next week",
       "why": "*next week* — «на следующей неделе». Это будущее."
      },
      {
       "t": "soon",
       "why": "*soon* — «скоро». Это будущее."
      },
      {
       "t": "yesterday",
       "ok": true,
       "why": "*yesterday* — «вчера». Это уже прошло, с will его не говорят."
      }
     ],
     "why": "Про будущее: tomorrow, next week, next year, soon. *yesterday* — уже прошло.",
     "retry": {
      "q": "Какое слово НЕ про будущее?",
      "cards": [
       {
        "t": "next year",
        "why": "*next year* — «в следующем году». Это будущее."
       },
       {
        "t": "tomorrow",
        "why": "*tomorrow* — «завтра». Это будущее."
       },
       {
        "t": "soon",
        "why": "*soon* — «скоро». Это будущее."
       },
       {
        "t": "last week",
        "ok": true,
        "why": "*last week* — «на прошлой неделе». Это уже прошло, с will его не говорят."
       }
      ],
      "why": "Про будущее: tomorrow, next week, next year, soon. *last week* — уже прошло."
     }
    },
    {
     "q": "Где ошибка?",
     "cards": [
      {
       "t": "she'll swim",
       "why": "*she'll swim* — верно: she will swim."
      },
      {
       "t": "we will go",
       "why": "*we will go* — верно."
      },
      {
       "t": "he will goes",
       "ok": true,
       "why": "После will — без -s: he will *go*."
      },
      {
       "t": "they'll play",
       "why": "*they'll play* — верно: they will play."
      }
     ],
     "why": "*will* одно для всех, а после него — глагол как в словаре: will go, will swim.",
     "retry": {
      "q": "Где ошибка?",
      "cards": [
       {
        "t": "I'll help",
        "why": "*I'll help* — верно: I will help."
       },
       {
        "t": "it will be",
        "why": "*it will be* — верно."
       },
       {
        "t": "Lulu will sings",
        "ok": true,
        "why": "После will — без -s: Lulu will *sing*."
       },
       {
        "t": "you'll see",
        "why": "*you'll see* — верно: you will see."
       }
      ],
      "why": "*will* одно для всех, а после него — глагол как в словаре: will sing, will help."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "Проверь: есть ли *will* (или *'ll*), нет ли после него *to* и -s, не изменилось ли само will.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "It will be sunny tomorrow.",
       "ok": true,
       "why": "*will be* — всё верно: «Завтра будет солнечно».",
       "brief": "*will* + be."
      },
      {
       "s": "Lulu will swims in the sea.",
       "ok": false,
       "why": "После will — без -s: Lulu will *swim* in the sea.",
       "brief": "После will — без -s."
      },
      {
       "s": "I'll help you, Dad!",
       "ok": true,
       "why": "*I'll* = I will. «Я помогу тебе, папа!» — всё верно.",
       "brief": "I'll = I will."
      },
      {
       "s": "We will to go to the park.",
       "ok": false,
       "why": "После will слово *to* не ставим: We will *go* to the park.",
       "brief": "После will — без to."
      },
      {
       "s": "He wills play tennis.",
       "ok": false,
       "why": "*will* не меняется: He *will* play tennis.",
       "brief": "*will* — без -s."
      },
      {
       "s": "They'll be at the beach soon.",
       "ok": true,
       "why": "*They'll be* = they will be. «Они скоро будут на пляже» — верно.",
       "brief": "They'll = they will."
      }
     ],
     "why": "*will* одно для всех (I'll, he'll, they'll). После него — глагол как в словаре: без to и без -s.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "It'll be cold next week.",
        "ok": true,
        "why": "*It'll be* = it will be. «На следующей неделе будет холодно» — верно.",
        "brief": "It'll = it will."
       },
       {
        "s": "Larry will plays football.",
        "ok": false,
        "why": "После will — без -s: Larry will *play* football.",
        "brief": "После will — без -s."
       },
       {
        "s": "I will to help you.",
        "ok": false,
        "why": "После will слово *to* не ставим: I will *help* you.",
        "brief": "После will — без to."
       },
       {
        "s": "Chuckles will eat the banana.",
        "ok": true,
        "why": "*will eat* — всё верно: «Чаклз съест банан».",
        "brief": "*will* + eat."
       },
       {
        "s": "She wills be a teacher.",
        "ok": false,
        "why": "*will* не меняется: She *will* be a teacher.",
        "brief": "*will* — без -s."
       },
       {
        "s": "We'll see Grandma soon.",
        "ok": true,
        "why": "*We'll see* = we will see. «Мы скоро увидим бабушку» — верно.",
        "brief": "We'll = we will."
       }
      ],
      "why": "*will* одно для всех (I'll, it'll, we'll). После него — глагол как в словаре: без to и без -s."
     }
    }
   ]
  }
 ]
};
