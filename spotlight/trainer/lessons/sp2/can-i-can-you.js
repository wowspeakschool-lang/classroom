/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp2-can-i-can-you",
 "grade": 2,
 "group": "7-9",
 "module": "Module 2 · My Birthday!",
 "topic": "can (permission/request)",
 "title": "Can I have…, please?",
 "memo": {
  "rule": "Просим что-то для себя: {p:Can I have} …, {g:please}? — «Можно мне …, пожалуйста?»",
  "tables": [
   {
    "title": "Как попросить",
    "head": [
     "",
     "Как сказать"
    ],
    "rows": [
     [
      "Просим",
      "{p:Can I have} a burger, {g:please}?\nМожно мне бургер, пожалуйста?"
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
    "bad": "Can I has a banana, please?",
    "good": "Can I have a banana, please?",
    "why": "После *Can I* — всегда *have*."
   },
   {
    "bad": "Can I have a apple, please?",
    "good": "Can I have an apple, please?",
    "why": "apple начинается с *a* — нужно *an*."
   }
  ],
  "remember": "*Can* — первым, потом *I have*. Без to! И не забудь {g:please}.",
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
    "en": "Can I have an apple, please?",
    "ru": "Можно мне яблоко, пожалуйста?"
   },
   {
    "en": "Can I have a burger, please?",
    "ru": "Можно мне бургер, пожалуйста?"
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "a или an?",
   "say": "Ты просишь: Can I have …? Разложи слова: с *a* или с *an*?",
   "hint": "Посмотри на первую букву слова: *a, e, i, o, u* → *an*. Другие буквы → *a*.",
   "items": [
    {
     "cols": [
      "Can I have *a* …?",
      "Can I have *an* …?"
     ],
     "why": "Слово начинается с *a, e, i, o, u* — *an*: an apple, an egg, an ice cream. Остальные — *a*: a banana, a burger.",
     "cards": [
      {
       "t": "apple",
       "c": 1,
       "why": "*apple* (яблоко) начинается с *a* — ставим *an*: an apple."
      },
      {
       "t": "banana",
       "c": 0,
       "why": "*banana* (банан) начинается не с a, e, i, o, u — ставим *a*: a banana."
      },
      {
       "t": "ice cream",
       "c": 1,
       "why": "*ice cream* (мороженое) начинается с *i* — ставим *an*: an ice cream."
      },
      {
       "t": "burger",
       "c": 0,
       "why": "*burger* (бургер) начинается не с a, e, i, o, u — ставим *a*: a burger."
      },
      {
       "t": "pizza",
       "c": 0,
       "why": "*pizza* (пицца) начинается не с a, e, i, o, u — ставим *a*: a pizza."
      },
      {
       "t": "sandwich",
       "c": 0,
       "why": "*sandwich* (бутерброд) начинается не с a, e, i, o, u — ставим *a*: a sandwich."
      }
     ],
     "retry": {
      "cols": [
       "Can I have *a* …?",
       "Can I have *an* …?"
      ],
      "why": "Слово начинается с *a, e, i, o, u* — *an*: an apple, an egg, an ice cream. Остальные — *a*: a banana, a burger.",
      "cards": [
       {
        "t": "ball",
        "c": 0,
        "why": "*ball* (мяч) начинается не с a, e, i, o, u — ставим *a*: a ball."
       },
       {
        "t": "egg",
        "c": 1,
        "why": "*egg* (яйцо) начинается с *e* — ставим *an*: an egg."
       },
       {
        "t": "doll",
        "c": 0,
        "why": "*doll* (кукла) начинается не с a, e, i, o, u — ставим *a*: a doll."
       },
       {
        "t": "apple",
        "c": 1,
        "why": "*apple* (яблоко) начинается с *a* — ставим *an*: an apple."
       },
       {
        "t": "teddy bear",
        "c": 0,
        "why": "*teddy bear* (плюшевый мишка) начинается не с a, e, i, o, u — ставим *a*: a teddy bear."
       },
       {
        "t": "car",
        "c": 0,
        "why": "*car* (машинка) начинается не с a, e, i, o, u — ставим *a*: a car."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Хочу есть!",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Просьба: *Can I have* a / an …, *please*? Can — первым, после Can I — have, без to.",
   "items": [
    {
     "names": [
      "Larry",
      "Mummy"
     ],
     "scene": "Ларри проголодался и просит у мамы еду.",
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
       "t": "Thank you! Can I ___ an apple, please?",
       "opts": [
        {
         "t": "have",
         "ok": true,
         "why": "После *Can I* — *have*: Can I have …?"
        },
        {
         "t": "has",
         "why": "После *Can I* всегда *have*, а не has: Can I have …?"
        },
        {
         "t": "to have",
         "why": "После *can* не ставим to: Can I have …?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Of course, Larry!"
      },
      {
       "who": 0,
       "t": "And can I have ___ ice cream, please?",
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
       "t": "Can I have a burger, ___?",
       "opts": [
        {
         "t": "please",
         "ok": true,
         "why": "*please* — «пожалуйста». Так просим вежливо."
        },
        {
         "t": "thank you",
         "why": "*thank you* — «спасибо», его говорят, когда уже дали. В просьбе — *please*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh, Larry! Of course!"
      }
     ],
     "why": "Просим так: *Can I have* a / an …, *please*? Без to и без has.",
     "retry": {
      "names": [
       "Lulu",
       "Grandma"
      ],
      "scene": "Лулу в гостях у бабушки и просит у неё еду.",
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
        "t": "Thank you! Can I ___ an egg, please?",
        "opts": [
         {
          "t": "have",
          "ok": true,
          "why": "После *Can I* — *have*: Can I have …?"
         },
         {
          "t": "has",
          "why": "После *Can I* всегда *have*, а не has: Can I have …?"
         },
         {
          "t": "to have",
          "why": "После *can* не ставим to: Can I have …?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Of course, Lulu!"
       },
       {
        "who": 0,
        "t": "And can I have ___ burger, please?",
        "opts": [
         {
          "t": "a",
          "ok": true,
          "why": "*burger* начинается не с a, e, i, o, u — ставим *a*."
         },
         {
          "t": "an",
          "why": "*an* — только перед a, e, i, o, u. *burger* начинается с b — нужно *a*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Of course!"
       },
       {
        "who": 0,
        "t": "Can I have a sandwich, ___?",
        "opts": [
         {
          "t": "please",
          "ok": true,
          "why": "*please* — «пожалуйста». Так просим вежливо."
         },
         {
          "t": "thank you",
          "why": "*thank you* — «спасибо», его говорят, когда уже дали. В просьбе — *please*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Oh, Lulu! Of course!"
       }
      ],
      "why": "Просим так: *Can I have* a / an …, *please*? Без to и без has."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери просьбу",
   "say": "Одно слово лишнее!",
   "hint": "*Can* — первым, потом *I have*, потом a / an и что просим, в конце *please*.",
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
      "an"
     ],
     "answer": "Can I have a banana, please?",
     "alt": [
      "Please can I have a banana?",
      "Can I please have a banana?"
     ],
     "why": "*Can* → *I* → *have* → a banana → *please*.",
     "wrong": [
      {
       "a": "I can have a banana please",
       "why": "Так получилось «Я могу взять …». В просьбе *Can* стоит первым: Can I have …?"
      }
     ],
     "extraWhy": {
      "an": "*banana* начинается с b — нужно *a*, а не an."
     },
     "retry": {
      "ru": "Можно мне яйцо, пожалуйста?",
      "words": [
       "Can",
       "I",
       "have",
       "an",
       "egg",
       "please"
      ],
      "extra": [
       "a"
      ],
      "answer": "Can I have an egg, please?",
      "alt": [
       "Please can I have an egg?",
       "Can I please have an egg?"
      ],
      "why": "*Can* → *I* → *have* → an egg → *please*.",
      "wrong": [
       {
        "a": "I can have an egg please",
        "why": "Так получилось «Я могу взять …». В просьбе *Can* стоит первым: Can I have …?"
       }
      ],
      "extraWhy": {
       "a": "*egg* начинается с e — нужно *an*, а не a."
      }
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что ты скажешь?",
   "say": "Соедини, что ты хочешь, с просьбой.",
   "hint": "Посмотри, что ты хочешь, и найди это слово в просьбе. Не забудь про *a / an*.",
   "items": [
    {
     "pairs": [
      {
       "l": "Ты хочешь мороженое.",
       "r": "Can I have an ice cream, please?",
       "why": "Просим мороженое — *Can I have an ice cream*, please?"
      },
      {
       "l": "Ты хочешь банан.",
       "r": "Can I have a banana, please?",
       "why": "Просим банан — *Can I have a banana*, please?"
      },
      {
       "l": "Ты хочешь яблоко.",
       "r": "Can I have an apple, please?",
       "why": "Просим яблоко — *Can I have an apple*, please?"
      },
      {
       "l": "Ты хочешь бутерброд.",
       "r": "Can I have a sandwich, please?",
       "why": "Просим бутерброд — *Can I have a sandwich*, please?"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Ты хочешь яйцо.",
        "r": "Can I have an egg, please?",
        "why": "Просим яйцо — *Can I have an egg*, please?"
       },
       {
        "l": "Ты хочешь бургер.",
        "r": "Can I have a burger, please?",
        "why": "Просим бургер — *Can I have a burger*, please?"
       },
       {
        "l": "Ты хочешь пиццу.",
        "r": "Can I have a pizza, please?",
        "why": "Просим пиццу — *Can I have a pizza*, please?"
       },
       {
        "l": "Ты хочешь мяч.",
        "r": "Can I have a ball, please?",
        "why": "Просим мяч — *Can I have a ball*, please?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "*Can* — первым. После Can I — *have*, без to. Перед a, e, i, o, u — *an*.",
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
       "s": "Can I to have a banana, please?",
       "ok": false,
       "why": "После *can* не ставим to: Can I *have* a banana, please?",
       "brief": "Без to: Can I have …"
      },
      {
       "s": "Can I has a sandwich, please?",
       "ok": false,
       "why": "После *Can I* — *have*, а не has: Can I *have* a sandwich, please?",
       "brief": "После Can I — *have*."
      },
      {
       "s": "I can have a burger, please?",
       "ok": false,
       "why": "В просьбе *Can* стоит первым: *Can I* have a burger, please?",
       "brief": "*Can* — первым."
      },
      {
       "s": "Can I have a pizza, please?",
       "ok": true,
       "why": "Всё верно: *Can I have* + a / an + что просим + *please*.",
       "brief": "Верно."
      },
      {
       "s": "Can I have a ice cream, please?",
       "ok": false,
       "why": "*ice cream* начинается с i — нужно *an*: Can I have *an* ice cream, please?",
       "brief": "*an* ice cream."
      }
     ],
     "why": "Просьба: *Can I have* a / an …, *please*? Can — первым, после Can I — have, без to.",
     "retry": {
      "q": "Правильно ли составлена просьба?",
      "rows": [
       {
        "s": "Can I have a sandwich, please?",
        "ok": true,
        "why": "Всё верно: *Can I have* + a / an + что просим + *please*.",
        "brief": "Верно."
       },
       {
        "s": "Can I to have an egg, please?",
        "ok": false,
        "why": "После *can* не ставим to: Can I *have* an egg, please?",
        "brief": "Без to: Can I have …"
       },
       {
        "s": "I can have an ice cream, please?",
        "ok": false,
        "why": "В просьбе *Can* стоит первым: *Can I* have an ice cream, please?",
        "brief": "*Can* — первым."
       },
       {
        "s": "Can I have an egg, please?",
        "ok": true,
        "why": "Всё верно: *Can I have* + a / an + что просим + *please*.",
        "brief": "Верно."
       },
       {
        "s": "Can I has a burger, please?",
        "ok": false,
        "why": "После *Can I* — *have*, а не has: Can I *have* a burger, please?",
        "brief": "После Can I — *have*."
       },
       {
        "s": "Can I have an banana, please?",
        "ok": false,
        "why": "*banana* начинается с b — нужно *a*: Can I have *a* banana, please?",
        "brief": "*a* banana."
       }
      ],
      "why": "Просьба: *Can I have* a / an …, *please*? Can — первым, после Can I — have, без to."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди ошибку",
   "say": "Три просьбы составлены правильно, одна — нет.",
   "hint": "Проверь: Can первым? После Can I — have? Перед a, e, i, o, u — an?",
   "items": [
    {
     "q": "Какая просьба составлена *неправильно*?",
     "cards": [
      {
       "t": "Can I have a sandwich, please?",
       "why": "Правильно: *Can I have* + a / an + что просим + *please*."
      },
      {
       "t": "Can I have an egg, please?",
       "why": "Правильно: *Can I have* + a / an + что просим + *please*."
      },
      {
       "t": "Can I have a pizza, please?",
       "why": "Правильно: *Can I have* + a / an + что просим + *please*."
      },
      {
       "t": "Can I have an banana, please?",
       "ok": true,
       "why": "*banana* начинается с b — нужно *a*: Can I have *a* banana, please?"
      }
     ],
     "why": "Перед a, e, i, o, u — *an*, перед другими буквами — *a*: a banana.",
     "retry": {
      "q": "Какая просьба составлена *неправильно*?",
      "cards": [
       {
        "t": "Can I have an apple, please?",
        "why": "Правильно: *Can I have* + a / an + что просим + *please*."
       },
       {
        "t": "Can I has a banana, please?",
        "ok": true,
        "why": "После *Can I* — *have*, а не has: Can I *have* a banana, please?"
       },
       {
        "t": "Can I have a burger, please?",
        "why": "Правильно: *Can I have* + a / an + что просим + *please*."
       },
       {
        "t": "Can I have an ice cream, please?",
        "why": "Правильно: *Can I have* + a / an + что просим + *please*."
       }
      ],
      "why": "После *Can I* всегда *have*: Can I have a banana, please?"
     }
    }
   ]
  }
 ]
};
