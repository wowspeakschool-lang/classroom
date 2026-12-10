/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp2-can-i-can-you",
 "grade": 2,
 "group": "7-9",
 "module": "Module 2 · My Birthday!",
 "topic": "can (permission/request)",
 "title": "Can I have…? Can I…?",
 "memo": {
  "rule": "Просим или спрашиваем разрешения — {p:Can} ставим *первым*: «Можно мне …?»",
  "tables": [
   {
    "title": "Как спросить",
    "head": [
     "",
     "Как сказать"
    ],
    "rows": [
     [
      "Просим вещь",
      "{p:Can I have} a burger, {g:please}?\nМожно мне бургер, пожалуйста?"
     ],
     [
      "Хочу сделать",
      "{p:Can I} wear my jeans?\nМожно мне надеть джинсы?"
     ],
     [
      "Хотим вместе",
      "{p:Can we} go in the boat?\nМожно нам покататься на лодке?"
     ],
     [
      "Отвечают",
      "{g:Of course!}\nКонечно!"
     ]
    ]
   },
   {
    "title": "a или an?",
    "head": [
     "{b:a} …",
     "{o:an} …"
    ],
    "rows": [
     [
      "{b:a} banana\nбанан",
      "{o:an} apple\nяблоко"
     ],
     [
      "{b:a} burger\nбургер",
      "{o:an} egg\nяйцо"
     ],
     [
      "{b:a} sandwich\nбутерброд",
      "{o:an} ice cream\nмороженое"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I can have a burger, please?",
    "good": "Can I have a burger, please?",
    "why": "В просьбе *Can* — первым."
   },
   {
    "bad": "Can I to wear my jeans?",
    "good": "Can I wear my jeans?",
    "why": "После *can* не ставим to."
   },
   {
    "bad": "Can I have a apple, please?",
    "good": "Can I have an apple, please?",
    "why": "apple начинается с *a* — нужно *an*."
   }
  ],
  "remember": "*Can* — первым. После can — действие без to и без -s: Can I *play*? Просим вещь — *have*, и не забудь {g:please}.",
  "note": "Слово начинается с *a, e, i, o, u* — ставим {o:an}: an apple, an egg, an ice cream.",
  "examples": [
   {
    "en": "Can I have an ice cream, please?",
    "ru": "Можно мне мороженое, пожалуйста?"
   },
   {
    "en": "Can I have a sandwich, please? — Of course!",
    "ru": "Можно мне бутерброд, пожалуйста? — Конечно!"
   },
   {
    "en": "It's hot today. Can I take off my jacket?",
    "ru": "Сегодня жарко. Можно мне снять куртку?"
   },
   {
    "en": "Can we go in the boat?",
    "ru": "Можно нам покататься на лодке?"
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Вещь или действие?",
   "say": "Разложи просьбы: просим вещь или хотим что-то сделать?",
   "hint": "Просим вещь (банан, мороженое) — *Can I have*. Хотим что-то сделать (поиграть, надеть) — *Can I* + действие.",
   "items": [
    {
     "cols": [
      "Просим вещь: *Can I have …?*",
      "Хотим сделать: *Can I …? / Can we …?*"
     ],
     "why": "Просим вещь — *Can I have* …? Хотим сами что-то сделать — *Can I* + действие? Вместе с кем-то — *Can we* + действие?",
     "cards": [
      {
       "t": "Можно мне банан?",
       "c": 0,
       "why": "Просим вещь — *Can I have* a banana?"
      },
      {
       "t": "Можно мне поиграть дома?",
       "c": 1,
       "why": "Хотим что-то сделать сами — *Can I* play at home?"
      },
      {
       "t": "Можно мне мороженое?",
       "c": 0,
       "why": "Просим вещь — *Can I have* an ice cream?"
      },
      {
       "t": "Можно мне надеть джинсы?",
       "c": 1,
       "why": "Хотим что-то сделать сами — *Can I* wear my jeans?"
      },
      {
       "t": "Можно мне бургер?",
       "c": 0,
       "why": "Просим вещь — *Can I have* a burger?"
      },
      {
       "t": "Можно нам покататься на лодке?",
       "c": 1,
       "why": "Хотим что-то сделать вместе — *Can we* go in the boat?"
      }
     ],
     "retry": {
      "cols": [
       "Просим вещь: *Can I have …?*",
       "Хотим сделать: *Can I …? / Can we …?*"
      ],
      "why": "Просим вещь — *Can I have* …? Хотим сами что-то сделать — *Can I* + действие? Вместе с кем-то — *Can we* + действие?",
      "cards": [
       {
        "t": "Можно мне снять куртку?",
        "c": 1,
        "why": "Хотим что-то сделать сами — *Can I* take off my jacket?"
       },
       {
        "t": "Можно мне яблоко?",
        "c": 0,
        "why": "Просим вещь — *Can I have* an apple?"
       },
       {
        "t": "Можно мне поиграть в саду?",
        "c": 1,
        "why": "Хотим что-то сделать сами — *Can I* play in the garden?"
       },
       {
        "t": "Можно мне бутерброд?",
        "c": 0,
        "why": "Просим вещь — *Can I have* a sandwich?"
       },
       {
        "t": "Можно мне яйцо?",
        "c": 0,
        "why": "Просим вещь — *Can I have* an egg?"
       },
       {
        "t": "Можно нам поиграть дома?",
        "c": 1,
        "why": "Хотим что-то сделать вместе — *Can we* play at home?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Мама, можно?",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "*Can* — первым. После can — действие без -s и без to. Перед a, e, i, o, u — *an*.",
   "items": [
    {
     "names": [
      "Larry",
      "Mummy"
     ],
     "scene": "Жаркий день. Ларри о многом просит маму.",
     "lines": [
      {
       "who": 0,
       "t": "Mummy, ___ have a sandwich, please?",
       "opts": [
        {
         "t": "can I",
         "ok": true,
         "why": "Это просьба-вопрос: *can* стоит перед I — can I have …?"
        },
        {
         "t": "I can",
         "why": "Так получилось «я могу» — это не просьба. В просьбе *can* стоит перед I: can I have …?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Of course!"
      },
      {
       "who": 0,
       "t": "It's hot today. Can I ___ off my jacket?",
       "opts": [
        {
         "t": "take",
         "ok": true,
         "why": "После *can* — действие без -s и без to: Can I *take* …?"
        },
        {
         "t": "takes",
         "why": "После *can* действие без -s: Can I *take* …?"
        },
        {
         "t": "to take",
         "why": "После *can* не ставим to: Can I *take* …?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Of course, Larry!"
      },
      {
       "who": 0,
       "t": "Can I have ___ ice cream, please?",
       "opts": [
        {
         "t": "an",
         "ok": true,
         "why": "*ice cream* начинается с i — ставим *an*."
        },
        {
         "t": "a",
         "why": "*ice cream* начинается с i — нужно *an*: an ice cream."
        }
       ]
      },
      {
       "who": 1,
       "t": "Of course!"
      },
      {
       "who": 0,
       "t": "Can I play in the garden, ___?",
       "opts": [
        {
         "t": "please",
         "ok": true,
         "why": "*please* — «пожалуйста». Так просим вежливо."
        },
        {
         "t": "thank you",
         "why": "*thank you* — «спасибо», его говорят, когда уже разрешили или дали. В просьбе — *please*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh, Larry! Of course!"
      }
     ],
     "why": "*Can* — первым. Просим вещь — *Can I have* a / an …, please? Хотим что-то сделать — *Can I* + действие без -s и без to.",
     "retry": {
      "names": [
       "Lulu",
       "Grandma"
      ],
      "scene": "Холодный день. Лулу в гостях у бабушки и о многом её просит.",
      "lines": [
       {
        "who": 0,
        "t": "Grandma, ___ have a banana, please?",
        "opts": [
         {
          "t": "can I",
          "ok": true,
          "why": "Это просьба-вопрос: *can* стоит перед I — can I have …?"
         },
         {
          "t": "I can",
          "why": "Так получилось «я могу» — это не просьба. В просьбе *can* стоит перед I: can I have …?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Of course!"
       },
       {
        "who": 0,
        "t": "It's cold today. Can I ___ my jeans?",
        "opts": [
         {
          "t": "wear",
          "ok": true,
          "why": "После *can* — действие без -s и без to: Can I *wear* …?"
         },
         {
          "t": "wears",
          "why": "После *can* действие без -s: Can I *wear* …?"
         },
         {
          "t": "to wear",
          "why": "После *can* не ставим to: Can I *wear* …?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Of course, Lulu!"
       },
       {
        "who": 0,
        "t": "Can I have ___ egg, please?",
        "opts": [
         {
          "t": "an",
          "ok": true,
          "why": "*egg* начинается с e — ставим *an*."
         },
         {
          "t": "a",
          "why": "*egg* начинается с e — нужно *an*: an egg."
         }
        ]
       },
       {
        "who": 1,
        "t": "Of course!"
       },
       {
        "who": 0,
        "t": "Can I play at home, ___?",
        "opts": [
         {
          "t": "please",
          "ok": true,
          "why": "*please* — «пожалуйста». Так просим вежливо."
         },
         {
          "t": "thank you",
          "why": "*thank you* — «спасибо», его говорят, когда уже разрешили или дали. В просьбе — *please*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Oh, Lulu! Of course!"
       }
      ],
      "why": "*Can* — первым. Просим вещь — *Can I have* a / an …, please? Хотим что-то сделать — *Can I* + действие без -s и без to."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери просьбу",
   "say": "Одно слово лишнее!",
   "hint": "*Can* — первым (можно после имени: Mum, can I …?). Потом *I*, потом действие без to и без -s.",
   "items": [
    {
     "ru": "Можно мне мороженое, пожалуйста?",
     "words": [
      "Can",
      "I",
      "have",
      "an",
      "ice",
      "cream",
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
     "why": "*Can* → *I* → *have* → an ice cream → *please*.",
     "wrong": [
      {
       "a": "I can have an ice cream please",
       "why": "Так получилось «Я могу взять …». В просьбе *Can* стоит первым: Can I have …?"
      }
     ],
     "extraWhy": {
      "to": "После *can* не нужно to: Can I *have* …?"
     },
     "retry": {
      "ru": "Можно мне бургер, пожалуйста?",
      "words": [
       "Can",
       "I",
       "have",
       "a",
       "burger",
       "please"
      ],
      "extra": [
       "to"
      ],
      "answer": "Can I have a burger, please?",
      "alt": [
       "Please can I have a burger?",
       "Can I please have a burger?"
      ],
      "why": "*Can* → *I* → *have* → a burger → *please*.",
      "wrong": [
       {
        "a": "I can have a burger please",
        "why": "Так получилось «Я могу взять …». В просьбе *Can* стоит первым: Can I have …?"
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
      "wears"
     ],
     "answer": "Mum, can I wear my jeans?",
     "alt": [
      "Can I wear my jeans, Mum?"
     ],
     "why": "Спрашиваем разрешения: *can I* + действие (*wear*)?",
     "wrong": [
      {
       "a": "Mum I can wear my jeans",
       "why": "Так получилось «Мама, я могу надеть джинсы». В просьбе *can* стоит перед I: can I wear …?"
      }
     ],
     "extraWhy": {
      "wears": "После *can* действие без -s: can I *wear* …?"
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
       "takes"
      ],
      "answer": "Mum, can I take off my jacket?",
      "alt": [
       "Can I take off my jacket, Mum?",
       "Mum, can I take my jacket off?",
       "Can I take my jacket off, Mum?"
      ],
      "why": "Спрашиваем разрешения: *can I* + действие (*take off*)?",
      "wrong": [
       {
        "a": "Mum I can take off my jacket",
        "why": "Так получилось «Мама, я могу снять куртку». В просьбе *can* стоит перед I: can I take off …?"
       }
      ],
      "extraWhy": {
       "takes": "После *can* действие без -s: can I *take* off …?"
      }
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что ты скажешь?",
   "say": "Соедини, что ты хочешь, с просьбой.",
   "hint": "Хочешь вещь — *Can I have …?* Хочешь что-то сделать сам — *Can I …?* Вместе с другом — *Can we …?*",
   "items": [
    {
     "pairs": [
      {
       "l": "Ты хочешь мороженое.",
       "r": "Can I have an ice cream, please?",
       "why": "Просим вещь — *Can I have* an ice cream, please?"
      },
      {
       "l": "Тебе жарко в куртке.",
       "r": "Can I take off my jacket?",
       "why": "Хотим снять куртку — спрашиваем разрешения: *Can I* take off …?"
      },
      {
       "l": "Ты хочешь поиграть в саду.",
       "r": "Can I play in the garden?",
       "why": "Хотим поиграть — спрашиваем разрешения: *Can I* play …?"
      },
      {
       "l": "Вы с Лулу хотите покататься на лодке.",
       "r": "Can we go in the boat?",
       "why": "Спрашиваем разрешения для нас обоих — *Can we* go …?"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Ты хочешь банан.",
        "r": "Can I have a banana, please?",
        "why": "Просим вещь — *Can I have* a banana, please?"
       },
       {
        "l": "Ты хочешь надеть джинсы.",
        "r": "Can I wear my jeans?",
        "why": "Хотим надеть джинсы — спрашиваем разрешения: *Can I* wear …?"
       },
       {
        "l": "Ты хочешь поиграть дома.",
        "r": "Can I play at home?",
        "why": "Хотим поиграть дома — спрашиваем разрешения: *Can I* play …?"
       },
       {
        "l": "Ты хочешь яблоко.",
        "r": "Can I have an apple, please?",
        "why": "Просим вещь — *Can I have* an apple, please?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "*Can* — первым. После can — действие без to и без -s. Просим вещь — *have*, перед a, e, i, o, u — *an*.",
   "items": [
    {
     "q": "Правильно ли составлена просьба?",
     "rows": [
      {
       "s": "Can I have an apple, please?",
       "ok": true,
       "why": "Всё верно: *Can I have* + a / an + что просим + *please*.",
       "brief": "Верно."
      },
      {
       "s": "Can I to wear my jeans?",
       "ok": false,
       "why": "После *can* не ставим to: Can I *wear* my jeans?",
       "brief": "Без to: Can I wear …"
      },
      {
       "s": "Can I has a banana, please?",
       "ok": false,
       "why": "После *Can I* — *have*, а не has: Can I *have* a banana, please?",
       "brief": "После Can I — *have*."
      },
      {
       "s": "I can have a burger, please?",
       "ok": false,
       "why": "В просьбе *Can* стоит первым: *Can I* have a burger, please?",
       "brief": "*Can* — первым."
      },
      {
       "s": "Can we go in the boat?",
       "ok": true,
       "why": "Всё верно: *Can* первым, потом действие без to и без -s.",
       "brief": "Верно."
      },
      {
       "s": "Can I have a ice cream, please?",
       "ok": false,
       "why": "*ice cream* начинается с i — нужно *an*: Can I have *an* ice cream, please?",
       "brief": "*an* ice cream."
      }
     ],
     "why": "*Can* — первым. После can — действие без to и без -s. Просим вещь — *have*, перед a, e, i, o, u — *an*.",
     "retry": {
      "q": "Правильно ли составлена просьба?",
      "rows": [
       {
        "s": "Can I play at home?",
        "ok": true,
        "why": "Всё верно: *Can* первым, потом действие без to и без -s.",
        "brief": "Верно."
       },
       {
        "s": "Can I takes off my jacket?",
        "ok": false,
        "why": "После *can* действие без -s: Can I *take* off my jacket?",
        "brief": "Без -s: Can I take …"
       },
       {
        "s": "I can have an egg, please?",
        "ok": false,
        "why": "В просьбе *Can* стоит первым: *Can I* have an egg, please?",
        "brief": "*Can* — первым."
       },
       {
        "s": "Can I have a sandwich, please?",
        "ok": true,
        "why": "Всё верно: *Can I have* + a / an + что просим + *please*.",
        "brief": "Верно."
       },
       {
        "s": "Can I to have an apple, please?",
        "ok": false,
        "why": "После *can* не ставим to: Can I *have* an apple, please?",
        "brief": "Без to: Can I have …"
       },
       {
        "s": "Can I have an banana, please?",
        "ok": false,
        "why": "*banana* начинается с b — нужно *a*: Can I have *a* banana, please?",
        "brief": "*a* banana."
       }
      ],
      "why": "*Can* — первым. После can — действие без to и без -s. Просим вещь — *have*, перед a, e, i, o, u — *an*."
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
       "why": "Правильно: *Can I have* + a / an + что просим + *please*."
      },
      {
       "t": "Can I wear my jeans?",
       "why": "Правильно: *Can* первым, потом действие без -s и без to."
      },
      {
       "t": "Can we go in the boat?",
       "why": "Правильно: *Can* первым, потом действие без -s и без to."
      },
      {
       "t": "Can I plays at home?",
       "ok": true,
       "why": "После *can* действие без -s: Can I *play* at home?"
      }
     ],
     "why": "После can — действие без -s и без to: Can I play at home?",
     "retry": {
      "q": "Какая просьба составлена *неправильно*?",
      "cards": [
       {
        "t": "Can I have an egg, please?",
        "why": "Правильно: *Can I have* + a / an + что просим + *please*."
       },
       {
        "t": "Can I take off my jacket?",
        "why": "Правильно: *Can* первым, потом действие без -s и без to."
       },
       {
        "t": "Can I has a banana, please?",
        "ok": true,
        "why": "После *Can I* — *have*, а не has: Can I *have* a banana, please?"
       },
       {
        "t": "Can I play in the garden?",
        "why": "Правильно: *Can* первым, потом действие без -s и без to."
       }
      ],
      "why": "После *Can I* всегда *have*: Can I have a banana, please?"
     }
    }
   ]
  }
 ]
};
