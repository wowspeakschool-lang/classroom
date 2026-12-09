/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp2-can-i-can-you",
 "grade": 2,
 "group": "7-9",
 "module": "Module 2 · My Birthday!",
 "topic": "can (permission/request)",
 "title": "Can I have…? Can you…? Просьбы",
 "memo": {
  "rule": "*Can I have …, please?* — «Можно мне …, пожалуйста?» Так просим что-то для себя.\n*Can I* + действие? — «Можно мне …?» Так спрашиваем разрешения: Can I play?\n*Can you …, please?* — «Ты можешь …, пожалуйста?» Так просим другого что-то сделать.\n*Can* ставим перед *I*, *you* или *we*. После can — действие без to. И не забудь волшебное слово *please*!",
  "table": {
   "head": [
    "Что хотим",
    "Как сказать"
   ],
   "rows": [
    [
     "попросить что-то для себя",
     "*Can I have* a burger, please?"
    ],
    [
     "спросить разрешения",
     "*Can I* wear my jeans?"
    ],
    [
     "попросить другого",
     "*Can you* help me, please?"
    ]
   ]
  },
  "note": "Вежливо ответить можно так: *Of course!* — «Конечно!» *Here you are.* — «Вот, держи».",
  "examples": [
   {
    "en": "Can I have an ice cream, please?",
    "ru": "Можно мне мороженое, пожалуйста?"
   },
   {
    "en": "Can I take off my jacket?",
    "ru": "Можно мне снять куртку?"
   },
   {
    "en": "Can we go in the boat?",
    "ru": "Можно нам покататься на лодке?"
   },
   {
    "en": "Can you help me, please?",
    "ru": "Ты можешь мне помочь, пожалуйста?"
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Как попросить?",
   "say": "Разложи просьбы по столбикам.",
   "hint": "Просим вещь — *Can I have*. Хотим что-то сделать сами — *Can I* + действие. Просим другого — *Can you*.",
   "items": [
    {
     "cols": [
      "*Can I have …?*",
      "*Can I …?*",
      "*Can you …?*"
     ],
     "why": "Просим вещь — *Can I have* …? Спрашиваем, можно ли самому что-то сделать, — *Can I* + действие? Просим другого что-то сделать — *Can you* …?",
     "cards": [
      {
       "t": "Можно мне банан?",
       "c": 0,
       "why": "Просим вещь (банан) — *Can I have* a banana?"
      },
      {
       "t": "Можно мне мороженое?",
       "c": 0,
       "why": "Просим вещь (мороженое) — *Can I have* an ice cream?"
      },
      {
       "t": "Можно мне бургер?",
       "c": 0,
       "why": "Просим вещь (бургер) — *Can I have* a burger?"
      },
      {
       "t": "Можно мне поиграть?",
       "c": 1,
       "why": "Хотим сами что-то сделать (поиграть) — *Can I* play?"
      },
      {
       "t": "Можно мне надеть джинсы?",
       "c": 1,
       "why": "Хотим сами что-то сделать (надеть джинсы) — *Can I* wear my jeans?"
      },
      {
       "t": "Ты можешь мне помочь?",
       "c": 2,
       "why": "Просим другого человека — *Can you* help me?"
      },
      {
       "t": "Ты можешь открыть дверь?",
       "c": 2,
       "why": "Просим другого человека — *Can you* open the door?"
      }
     ],
     "retry": {
      "cols": [
       "*Can I have …?*",
       "*Can I …?*",
       "*Can you …?*"
      ],
      "why": "Просим вещь — *Can I have* …? Спрашиваем, можно ли самому что-то сделать, — *Can I* + действие? Просим другого что-то сделать — *Can you* …?",
      "cards": [
       {
        "t": "Можно мне яблоко?",
        "c": 0,
        "why": "Просим вещь (яблоко) — *Can I have* an apple?"
       },
       {
        "t": "Можно мне бутерброд?",
        "c": 0,
        "why": "Просим вещь (бутерброд) — *Can I have* a sandwich?"
       },
       {
        "t": "Можно мне снять куртку?",
        "c": 1,
        "why": "Хотим сами что-то сделать (снять куртку) — *Can I* take off my jacket?"
       },
       {
        "t": "Можно мне поиграть дома?",
        "c": 1,
        "why": "Хотим сами что-то сделать (поиграть дома) — *Can I* play at home?"
       },
       {
        "t": "Можно мне выйти?",
        "c": 1,
        "why": "Хотим сами что-то сделать (выйти) — *Can I* go out?"
       },
       {
        "t": "Ты можешь закрыть окно?",
        "c": 2,
        "why": "Просим другого человека — *Can you* close the window?"
       },
       {
        "t": "Мама, ты можешь мне помочь?",
        "c": 2,
        "why": "Просим другого человека — *Can you* help me, Mum?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "День рождения Ларри",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Просьба начинается с *Can*. Просим для себя — *Can I*, просим другого — *Can you*. После can — действие без -s и без to.",
   "items": [
    {
     "names": [
      "Larry",
      "Mum"
     ],
     "scene": "У Ларри день рождения. Он просит маму о разном.",
     "lines": [
      {
       "who": 1,
       "t": "Happy birthday, Larry!"
      },
      {
       "who": 0,
       "t": "Thank you, Mum! ___ have a burger, please?",
       "opts": [
        {
         "t": "Can I",
         "ok": true,
         "why": "Ларри просит для себя, это вопрос — *Can I* have …?"
        },
        {
         "t": "I can",
         "why": "Это просьба-вопрос — *Can* стоит в начале: Can I have …?"
        },
        {
         "t": "Can you",
         "why": "*Can you* — так просим другого что-то сделать. А Ларри просит для себя: *Can I* have …?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Of course! Here you are."
      },
      {
       "who": 0,
       "t": "Mum, can you ___ me, please? I can't open the box.",
       "opts": [
        {
         "t": "help",
         "ok": true,
         "why": "После *can* — действие без -s и без to: Can you *help* me?"
        },
        {
         "t": "helps",
         "why": "После *can* действие без -s: Can you *help* me?"
        },
        {
         "t": "to help",
         "why": "После *can* не ставим to: Can you *help* me?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Of course!"
      },
      {
       "who": 0,
       "t": "Can I ___ with my friends now?",
       "opts": [
        {
         "t": "play",
         "ok": true,
         "why": "После *can* — действие без -s и без to: Can I *play* …?"
        },
        {
         "t": "to play",
         "why": "После *can* не ставим to: Can I *play* …?"
        },
        {
         "t": "plays",
         "why": "После *can* действие без -s: Can I *play* …?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, you can!"
      }
     ],
     "why": "Для себя — *Can I have …?* / *Can I* + действие? Просим другого — *Can you …?* После can — действие без -s и без to.",
     "retry": {
      "names": [
       "Lulu",
       "Grandma"
      ],
      "scene": "Лулу пришла в гости к бабушке.",
      "lines": [
       {
        "who": 1,
        "t": "Hello, Lulu! Come in!"
       },
       {
        "who": 0,
        "t": "Hello, Grandma! ___ have an apple, please?",
        "opts": [
         {
          "t": "Can I",
          "ok": true,
          "why": "Лулу просит для себя, это вопрос — *Can I* have …?"
         },
         {
          "t": "I can",
          "why": "Это просьба-вопрос — *Can* стоит в начале: Can I have …?"
         },
         {
          "t": "Can you",
          "why": "*Can you* — так просим другого что-то сделать. А Лулу просит для себя: *Can I* have …?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Of course! Here you are."
       },
       {
        "who": 0,
        "t": "Grandma, can you ___ me, please? I can't open the door.",
        "opts": [
         {
          "t": "help",
          "ok": true,
          "why": "После *can* — действие без -s и без to: Can you *help* me?"
         },
         {
          "t": "helps",
          "why": "После *can* действие без -s: Can you *help* me?"
         },
         {
          "t": "to help",
          "why": "После *can* не ставим to: Can you *help* me?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Of course!"
       },
       {
        "who": 0,
        "t": "Can I ___ in the garden now?",
        "opts": [
         {
          "t": "play",
          "ok": true,
          "why": "После *can* — действие без -s и без to: Can I *play* …?"
         },
         {
          "t": "to play",
          "why": "После *can* не ставим to: Can I *play* …?"
         },
         {
          "t": "plays",
          "why": "После *can* действие без -s: Can I *play* …?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, you can!"
       }
      ],
      "why": "Для себя — *Can I have …?* / *Can I* + действие? Просим другого — *Can you …?* После can — действие без -s и без to."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери просьбу",
   "say": "Одно слово лишнее!",
   "hint": "*Can* — в начале (можно после имени: Mum, can I …?). Потом *I* или *you*, потом действие.",
   "items": [
    {
     "ru": "Можно мне мороженое, пожалуйста?",
     "words": [
      "Can",
      "I",
      "have",
      "an",
      "ice cream",
      "please"
     ],
     "extra": [
      "to"
     ],
     "answer": "Can I have an ice cream, please?",
     "alt": [
      "Please can I have an ice cream?",
      "Can I please have an ice cream?"
     ],
     "why": "*Can* → *I* → *have* → что просим → please.",
     "wrong": [
      {
       "a": "I can have an ice cream please",
       "why": "Так получилось «Я могу взять мороженое». В просьбе *Can* стоит в начале: Can I have …?"
      }
     ],
     "extraWhy": {
      "to": "После *can* не нужно to: Can I *have* …?"
     },
     "retry": {
      "ru": "Можно мне банан, пожалуйста?",
      "words": [
       "Can",
       "I",
       "have",
       "a",
       "banana",
       "please"
      ],
      "extra": [
       "to"
      ],
      "answer": "Can I have a banana, please?",
      "alt": [
       "Please can I have a banana?",
       "Can I please have a banana?"
      ],
      "why": "*Can* → *I* → *have* → что просим → please.",
      "wrong": [
       {
        "a": "I can have a banana please",
        "why": "Так получилось «Я могу взять банан». В просьбе *Can* стоит в начале: Can I have …?"
       }
      ],
      "extraWhy": {
       "to": "После *can* не нужно to: Can I *have* …?"
      }
     }
    },
    {
     "ru": "Мама, можно мне надеть джинсы?",
     "words": [
      "Mum",
      "can",
      "I",
      "wear",
      "my",
      "jeans"
     ],
     "extra": [
      "you"
     ],
     "answer": "Mum, can I wear my jeans?",
     "alt": [
      "Can I wear my jeans, Mum?"
     ],
     "why": "Спрашиваем разрешения для себя: *can I* + действие (*wear*)?",
     "extraWhy": {
      "you": "Разрешения просим для себя — нужно *I*: Can I wear …? *Can you* — это просьба к маме что-то сделать."
     },
     "retry": {
      "ru": "Мама, можно мне снять куртку?",
      "words": [
       "Mum",
       "can",
       "I",
       "take",
       "off",
       "my",
       "jacket"
      ],
      "extra": [
       "you"
      ],
      "answer": "Mum, can I take off my jacket?",
      "alt": [
       "Can I take off my jacket, Mum?",
       "Mum, can I take my jacket off?",
       "Can I take my jacket off, Mum?"
      ],
      "why": "Спрашиваем разрешения для себя: *can I* + действие (*take off*)?",
      "extraWhy": {
       "you": "Разрешения просим для себя — нужно *I*: Can I take off …? *Can you* — это просьба к маме что-то сделать."
      }
     }
    },
    {
     "ru": "Ты можешь мне помочь, пожалуйста?",
     "words": [
      "Can",
      "you",
      "help",
      "me",
      "please"
     ],
     "extra": [
      "helps"
     ],
     "answer": "Can you help me, please?",
     "alt": [
      "Please can you help me?",
      "Can you please help me?"
     ],
     "why": "Просим другого: *Can you* + действие (*help*)?",
     "extraWhy": {
      "helps": "После *can* действие без -s: Can you *help* me?"
     },
     "retry": {
      "ru": "Ты можешь открыть дверь, пожалуйста?",
      "words": [
       "Can",
       "you",
       "open",
       "the",
       "door",
       "please"
      ],
      "extra": [
       "opens"
      ],
      "answer": "Can you open the door, please?",
      "alt": [
       "Please can you open the door?",
       "Can you please open the door?"
      ],
      "why": "Просим другого: *Can you* + действие (*open*)?",
      "extraWhy": {
       "opens": "После *can* действие без -s: Can you *open* the door?"
      }
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что ты скажешь?",
   "say": "Соедини ситуацию с просьбой.",
   "hint": "Хочешь вещь — *Can I have …?* Хочешь что-то сделать сам — *Can I …?* Нужна помощь другого — *Can you …?*",
   "items": [
    {
     "pairs": [
      {
       "l": "Ты хочешь мороженое.",
       "r": "Can I have an ice cream, please?",
       "why": "Просим вещь для себя — *Can I have* …?"
      },
      {
       "l": "Тебе жарко в куртке.",
       "r": "Can I take off my jacket?",
       "why": "Хотим снять куртку — спрашиваем разрешения: *Can I* take off …?"
      },
      {
       "l": "Тебе нужна помощь.",
       "r": "Can you help me, please?",
       "why": "Просим другого помочь — *Can you* help me?"
      },
      {
       "l": "Ты хочешь поиграть в саду.",
       "r": "Can I play in the garden?",
       "why": "Хотим поиграть — спрашиваем разрешения: *Can I* play …?"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Ты хочешь банан.",
        "r": "Can I have a banana, please?",
        "why": "Просим вещь для себя — *Can I have* …?"
       },
       {
        "l": "Ты хочешь надеть джинсы.",
        "r": "Can I wear my jeans?",
        "why": "Хотим надеть джинсы — спрашиваем разрешения: *Can I* wear …?"
       },
       {
        "l": "В комнате холодно, окно открыто.",
        "r": "Can you close the window, please?",
        "why": "Просим другого закрыть окно — *Can you* close …?"
       },
       {
        "l": "Вы с друзьями хотите покататься на лодке.",
        "r": "Can we go in the boat?",
        "why": "Спрашиваем разрешения для нас всех — *Can we* go …?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "*Can* — в начале. После can — действие без -s и без to.",
   "items": [
    {
     "q": "Правильно ли составлена просьба?",
     "rows": [
      {
       "s": "Can I have an apple, please?",
       "ok": true,
       "why": "Всё верно: *Can I have* + что просим + please.",
       "brief": "*Can I have* … please — верно."
      },
      {
       "s": "Can I to go out?",
       "ok": false,
       "why": "После *can* не ставим to: Can I *go* out?",
       "brief": "Без to: Can I *go* out?"
      },
      {
       "s": "Can you help me, please?",
       "ok": true,
       "why": "Всё верно: *Can you* + действие + please.",
       "brief": "*Can you help* — верно."
      },
      {
       "s": "Can I has a banana, please?",
       "ok": false,
       "why": "После *can* — *have*, а не has: Can I *have* a banana, please?",
       "brief": "После can — *have*."
      },
      {
       "s": "I can have a burger, please?",
       "ok": false,
       "why": "В просьбе *Can* стоит в начале: *Can I* have a burger, please?",
       "brief": "*Can* — в начале."
      },
      {
       "s": "Can I come in?",
       "ok": true,
       "why": "Всё верно: *Can I* + действие. «Можно войти?»",
       "brief": "*Can I come in?* — верно."
      }
     ],
     "why": "Просьба: *Can I have …? / Can I …? / Can you …?* После can — действие без -s и без to.",
     "retry": {
      "q": "Правильно ли составлена просьба?",
      "rows": [
       {
        "s": "Can I have a sandwich, please?",
        "ok": true,
        "why": "Всё верно: *Can I have* + что просим + please.",
        "brief": "*Can I have* … please — верно."
       },
       {
        "s": "Can I to come in?",
        "ok": false,
        "why": "После *can* не ставим to: Can I *come* in?",
        "brief": "Без to: Can I *come* in?"
       },
       {
        "s": "Can you close the door, please?",
        "ok": true,
        "why": "Всё верно: *Can you* + действие + please.",
        "brief": "*Can you close* — верно."
       },
       {
        "s": "Can I has an ice cream, please?",
        "ok": false,
        "why": "После *can* — *have*, а не has: Can I *have* an ice cream, please?",
        "brief": "После can — *have*."
       },
       {
        "s": "You can help me, please?",
        "ok": false,
        "why": "В просьбе *Can* стоит в начале: *Can you* help me, please?",
        "brief": "*Can* — в начале."
       },
       {
        "s": "Can I go out?",
        "ok": true,
        "why": "Всё верно: *Can I* + действие. «Можно выйти?»",
        "brief": "*Can I go out?* — верно."
       }
      ],
      "why": "Просьба: *Can I have …? / Can I …? / Can you …?* После can — действие без -s и без to."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди ошибку",
   "say": "Три просьбы составлены правильно, одна — нет.",
   "hint": "Проверь, где стоит *can* и что идёт после него.",
   "items": [
    {
     "q": "Какая просьба составлена *неправильно*?",
     "cards": [
      {
       "t": "Can I have a sandwich, please?",
       "why": "Правильно: *Can I have* + что просим + please."
      },
      {
       "t": "Can you open the window, please?",
       "why": "Правильно: *Can you* + действие + please."
      },
      {
       "t": "Can I wear my jeans?",
       "why": "Правильно: *Can I* + действие."
      },
      {
       "t": "Can I plays at home?",
       "ok": true,
       "why": "После *can* действие без -s: Can I *play* at home?"
      }
     ],
     "why": "*Can* — в начале, после can — действие без -s и без to: Can I play at home?",
     "retry": {
      "q": "Какая просьба составлена *неправильно*?",
      "cards": [
       {
        "t": "Can I have an apple, please?",
        "why": "Правильно: *Can I have* + что просим + please."
       },
       {
        "t": "Can I take off my jacket?",
        "why": "Правильно: *Can I* + действие."
       },
       {
        "t": "Can you help me, please?",
        "why": "Правильно: *Can you* + действие + please."
       },
       {
        "t": "Can you to close the door?",
        "ok": true,
        "why": "После *can* не ставим to: Can you *close* the door?"
       }
      ],
      "why": "*Can* — в начале, после can — действие без -s и без to: Can you close the door?"
     }
    }
   ]
  }
 ]
};
