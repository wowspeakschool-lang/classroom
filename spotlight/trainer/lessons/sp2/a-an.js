/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp2-a-an",
 "grade": 2,
 "group": "7-9",
 "module": "Module 2 · My Birthday!",
 "topic": "a/an",
 "title": "a / an",
 "video": "7+/a, an.mp4",
 "memo": {
  "rule": "Перед *одним* предметом ставим {b:a} или {o:an}. По-русски не переводим. Смотри на *первую букву* слова.",
  "table": {
   "head": [
    "",
    "Первая буква",
    "Пример"
   ],
   "rows": [
    [
     "{b:a}",
     "любая другая:\nb, c, d, t…",
     "{b:a} banana\nбанан\n{b:a} chair\nстул"
    ],
    [
     "{o:an}",
     "гласная:\n{o:a, e, i, o, u}",
     "{o:an} {o:a}pple\nяблоко\n{o:an} {o:e}gg\nяйцо"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "I've got a apple.",
    "good": "I've got an apple.",
    "why": "apple начинается с *a* — нужно *an*."
   },
   {
    "bad": "It's an chair.",
    "good": "It's a chair.",
    "why": "chair начинается с *c* — нужно *a*."
   }
  ],
  "remember": "Скажи вслух: «a apple» — язык спотыкается, а «{o:an} apple» — легко!",
  "note": "Ещё с an: {o:an} {o:i}sland, {o:an} {o:i}ce cream, {o:an} {o:e}lephant.",
  "examples": [
   {
    "en": "It's a radio.",
    "ru": "Это радио."
   },
   {
    "en": "I've got a teddy bear.",
    "ru": "У меня есть плюшевый мишка."
   },
   {
    "en": "Have an apple!",
    "ru": "Возьми яблоко!"
   },
   {
    "en": "Can I have an ice cream, please?",
    "ru": "Можно мне мороженое, пожалуйста?"
   },
   {
    "en": "Look! It's an island!",
    "ru": "Смотри! Это остров!"
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "a или an? Разложи слова",
   "hint": "Посмотри на первую букву слова. *a, e, i, o, u* → *an*. Другие буквы → *a*.",
   "items": [
    {
     "cols": [
      "*a*",
      "*an*"
     ],
     "why": "*an* — перед гласной: a, e, i, o, u. *a* — перед всеми другими буквами.",
     "cards": [
      {
       "t": "chair",
       "c": 0,
       "why": "*chair* начинается с буквы *c* → *a* chair."
      },
      {
       "t": "radio",
       "c": 0,
       "why": "*radio* начинается с буквы *r* → *a* radio."
      },
      {
       "t": "banana",
       "c": 0,
       "why": "*banana* начинается с буквы *b* → *a* banana."
      },
      {
       "t": "doll",
       "c": 0,
       "why": "*doll* начинается с буквы *d* → *a* doll."
      },
      {
       "t": "apple",
       "c": 1,
       "why": "*apple* начинается с гласной *a* → *an* apple."
      },
      {
       "t": "egg",
       "c": 1,
       "why": "*egg* начинается с гласной *e* → *an* egg."
      },
      {
       "t": "elephant",
       "c": 1,
       "why": "*elephant* начинается с гласной *e* → *an* elephant."
      }
     ],
     "retry": {
      "cols": [
       "*a*",
       "*an*"
      ],
      "why": "*an* — перед гласной: a, e, i, o, u. *a* — перед всеми другими буквами.",
      "cards": [
       {
        "t": "table",
        "c": 0,
        "why": "*table* начинается с буквы *t* → *a* table."
       },
       {
        "t": "burger",
        "c": 0,
        "why": "*burger* начинается с буквы *b* → *a* burger."
       },
       {
        "t": "sandwich",
        "c": 0,
        "why": "*sandwich* начинается с буквы *s* → *a* sandwich."
       },
       {
        "t": "teddy bear",
        "c": 0,
        "why": "*teddy bear* начинается с буквы *t* → *a* teddy bear."
       },
       {
        "t": "ice cream",
        "c": 1,
        "why": "*ice cream* начинается с гласной *i* → *an* ice cream."
       },
       {
        "t": "island",
        "c": 1,
        "why": "*island* начинается с гласной *i* → *an* island."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее слово",
   "say": "Скажи каждое слово с *a* или *an*.",
   "hint": "Посмотри на первую букву каждого слова. Гласная или нет?",
   "items": [
    {
     "q": "С тремя словами говорим одно и то же: *a* или *an*. Какое слово лишнее?",
     "cards": [
      {
       "t": "chair",
       "why": "*chair* начинается с буквы *c* — не с гласной. Значит, *a* chair."
      },
      {
       "t": "radio",
       "why": "*radio* начинается с буквы *r* — не с гласной. Значит, *a* radio."
      },
      {
       "t": "elephant",
       "why": "*elephant* начинается с гласной *e* — нужно *an* elephant. А с другими словами — *a*.",
       "ok": true
      },
      {
       "t": "doll",
       "why": "*doll* начинается с буквы *d* — не с гласной. Значит, *a* doll."
      }
     ],
     "why": "*an* — перед гласной: a, e, i, o, u. *a* — перед другими буквами.",
     "retry": {
      "q": "С тремя словами говорим одно и то же: *a* или *an*. Какое слово лишнее?",
      "cards": [
       {
        "t": "table",
        "why": "*table* начинается с буквы *t* — не с гласной. Значит, *a* table."
       },
       {
        "t": "apple",
        "why": "*apple* начинается с гласной *a* — нужно *an* apple. А с другими словами — *a*.",
        "ok": true
       },
       {
        "t": "bed",
        "why": "*bed* начинается с буквы *b* — не с гласной. Значит, *a* bed."
       },
       {
        "t": "ball",
        "why": "*ball* начинается с буквы *b* — не с гласной. Значит, *a* ball."
       }
      ],
      "why": "*an* — перед гласной: a, e, i, o, u. *a* — перед другими буквами."
     }
    },
    {
     "q": "С тремя словами говорим одно и то же: *a* или *an*. Какое слово лишнее?",
     "cards": [
      {
       "t": "apple",
       "why": "*apple* начинается с гласной *a*. Значит, *an* apple."
      },
      {
       "t": "egg",
       "why": "*egg* начинается с гласной *e*. Значит, *an* egg."
      },
      {
       "t": "sandwich",
       "why": "*sandwich* начинается с буквы *s* — нужно *a* sandwich. А с другими словами — *an*.",
       "ok": true
      },
      {
       "t": "island",
       "why": "*island* начинается с гласной *i*. Значит, *an* island."
      }
     ],
     "why": "*an* — перед гласной: a, e, i, o, u. *a* — перед другими буквами.",
     "retry": {
      "q": "С тремя словами говорим одно и то же: *a* или *an*. Какое слово лишнее?",
      "cards": [
       {
        "t": "egg",
        "why": "*egg* начинается с гласной *e*. Значит, *an* egg."
       },
       {
        "t": "fish",
        "why": "*fish* начинается с буквы *f* — нужно *a* fish. А с другими словами — *an*.",
        "ok": true
       },
       {
        "t": "ice cream",
        "why": "*ice cream* начинается с гласной *i*. Значит, *an* ice cream."
       },
       {
        "t": "elephant",
        "why": "*elephant* начинается с гласной *e*. Значит, *an* elephant."
       }
      ],
      "why": "*an* — перед гласной: a, e, i, o, u. *a* — перед другими буквами."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери a или an",
   "hint": "Перед гласной (*a, e, i, o, u*) — *an*. Перед другими буквами — *a*.",
   "items": [
    {
     "q": "It's ___ radio.",
     "opts": [
      {
       "t": "a",
       "ok": true,
       "why": "*radio* начинается с буквы *r* → *a* radio."
      },
      {
       "t": "an",
       "why": "*an* — только перед гласной (a, e, i, o, u). *r* — не гласная, поэтому *a* radio."
      }
     ],
     "retry": {
      "q": "It's ___ table.",
      "opts": [
       {
        "t": "a",
        "ok": true,
        "why": "*table* начинается с буквы *t* → *a* table."
       },
       {
        "t": "an",
        "why": "*an* — только перед гласной (a, e, i, o, u). *t* — не гласная, поэтому *a* table."
       }
      ]
     }
    },
    {
     "q": "Have ___ apple!",
     "opts": [
      {
       "t": "an",
       "ok": true,
       "why": "*apple* начинается с гласной *a* → *an* apple."
      },
      {
       "t": "a",
       "why": "Перед гласной *a* говорим не a, а *an*: an apple. Скажи «a apple» — язык спотыкается!"
      }
     ],
     "retry": {
      "q": "Have ___ egg!",
      "opts": [
       {
        "t": "an",
        "ok": true,
        "why": "*egg* начинается с гласной *e* → *an* egg."
       },
       {
        "t": "a",
        "why": "Перед гласной *e* говорим не a, а *an*: an egg. Скажи «a egg» — язык спотыкается!"
       }
      ]
     }
    },
    {
     "q": "I've got ___ teddy bear.",
     "opts": [
      {
       "t": "a",
       "ok": true,
       "why": "*teddy bear* начинается с буквы *t* → *a* teddy bear."
      },
      {
       "t": "an",
       "why": "*an* — только перед гласной (a, e, i, o, u). *t* — не гласная, поэтому *a* teddy bear."
      }
     ],
     "retry": {
      "q": "I've got ___ doll.",
      "opts": [
       {
        "t": "a",
        "ok": true,
        "why": "*doll* начинается с буквы *d* → *a* doll."
       },
       {
        "t": "an",
        "why": "*an* — только перед гласной (a, e, i, o, u). *d* — не гласная, поэтому *a* doll."
       }
      ]
     }
    },
    {
     "q": "Look! It's ___ island!",
     "opts": [
      {
       "t": "an",
       "ok": true,
       "why": "*island* начинается с гласной *i* → *an* island."
      },
      {
       "t": "a",
       "why": "Перед гласной *i* говорим не a, а *an*: an island. Скажи «a island» — язык спотыкается!"
      }
     ],
     "retry": {
      "q": "Can I have ___ ice cream, please?",
      "opts": [
       {
        "t": "an",
        "ok": true,
        "why": "*ice cream* начинается с гласной *i* → *an* ice cream."
       },
       {
        "t": "a",
        "why": "Перед гласной *i* говорим не a, а *an*: an ice cream. Скажи «a ice cream» — язык спотыкается!"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Поговорим!",
   "say": "Выбери *a* или *an* для каждого пропуска.",
   "hint": "Смотри на слово сразу после пропуска: с какой буквы оно начинается?",
   "items": [
    {
     "names": [
      "Larry",
      "Lulu"
     ],
     "scene": "Ларри и Лулу обедают.",
     "lines": [
      {
       "who": 0,
       "t": "Have ___ apple, Lulu!",
       "opts": [
        {
         "t": "an",
         "ok": true,
         "why": "*apple* начинается с гласной *a* → *an* apple."
        },
        {
         "t": "a",
         "why": "Перед гласной *a* говорим не a, а *an*: an apple."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, thank you. Can I have ___ banana, please?",
       "opts": [
        {
         "t": "a",
         "ok": true,
         "why": "*banana* начинается с буквы *b* → *a* banana."
        },
        {
         "t": "an",
         "why": "*an* — только перед гласной (a, e, i, o, u). *b* — не гласная, поэтому *a* banana."
        }
       ]
      },
      {
       "who": 0,
       "t": "Here you are. And ___ egg?",
       "opts": [
        {
         "t": "an",
         "ok": true,
         "why": "*egg* начинается с гласной *e* → *an* egg."
        },
        {
         "t": "a",
         "why": "Перед гласной *e* говорим не a, а *an*: an egg."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, please! Thank you, Larry!"
      }
     ],
     "why": "*an* — перед гласной: a, e, i, o, u. *a* — перед другими буквами.",
     "retry": {
      "names": [
       "Larry",
       "Mummy"
      ],
      "scene": "Ларри и мама на каникулах.",
      "lines": [
       {
        "who": 0,
        "t": "Look, Mummy! ___ island!",
        "opts": [
         {
          "t": "An",
          "ok": true,
          "why": "*island* начинается с гласной *i* → *an* island."
         },
         {
          "t": "A",
          "why": "Перед гласной *i* говорим не a, а *an*: an island."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes! And look! ___ fish!",
        "opts": [
         {
          "t": "A",
          "ok": true,
          "why": "*fish* начинается с буквы *f* → *a* fish."
         },
         {
          "t": "An",
          "why": "*an* — только перед гласной (a, e, i, o, u). *f* — не гласная, поэтому *a* fish."
         }
        ]
       },
       {
        "who": 0,
        "t": "Can I have ___ ice cream, please?",
        "opts": [
         {
          "t": "an",
          "ok": true,
          "why": "*ice cream* начинается с гласной *i* → *an* ice cream."
         },
         {
          "t": "a",
          "why": "Перед гласной *i* говорим не a, а *an*: an ice cream."
         }
        ]
       },
       {
        "who": 1,
        "t": "Here you are!"
       }
      ],
      "why": "*an* — перед гласной: a, e, i, o, u. *a* — перед другими буквами."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "Перед гласной (*a, e, i, o, u*) — *an*. Перед другими буквами — *a*.",
   "items": [
    {
     "q": "Правильно ли сказано?",
     "rows": [
      {
       "s": "It's a radio.",
       "ok": true,
       "why": "*radio* начинается с буквы *r* → *a* radio. Всё верно.",
       "brief": "*a* radio — верно."
      },
      {
       "s": "I've got a apple.",
       "ok": false,
       "why": "*apple* начинается с гласной *a* — нужно *an* apple, а не a.",
       "brief": "Нужно *an* apple."
      },
      {
       "s": "Look! An island!",
       "ok": true,
       "why": "*island* начинается с гласной *i* → *an* island. Всё верно.",
       "brief": "*an* island — верно."
      },
      {
       "s": "It's an chair.",
       "ok": false,
       "why": "*chair* начинается с буквы *c* — это не гласная. Нужно *a* chair, а не an.",
       "brief": "Нужно *a* chair."
      },
      {
       "s": "Can I have a sandwich, please?",
       "ok": true,
       "why": "*sandwich* начинается с буквы *s* → *a* sandwich. Всё верно.",
       "brief": "*a* sandwich — верно."
      },
      {
       "s": "Look! A elephant!",
       "ok": false,
       "why": "*elephant* начинается с гласной *e* — нужно *an* elephant, а не a.",
       "brief": "Нужно *an* elephant."
      }
     ],
     "why": "*an* — перед гласной: a, e, i, o, u. *a* — перед другими буквами.",
     "retry": {
      "q": "Правильно ли сказано?",
      "rows": [
       {
        "s": "It's a table.",
        "ok": true,
        "why": "*table* начинается с буквы *t* → *a* table. Всё верно.",
        "brief": "*a* table — верно."
       },
       {
        "s": "I've got an doll.",
        "ok": false,
        "why": "*doll* начинается с буквы *d* — это не гласная. Нужно *a* doll, а не an.",
        "brief": "Нужно *a* doll."
       },
       {
        "s": "It's an egg.",
        "ok": true,
        "why": "*egg* начинается с гласной *e* → *an* egg. Всё верно.",
        "brief": "*an* egg — верно."
       },
       {
        "s": "Can I have a ice cream, please?",
        "ok": false,
        "why": "*ice cream* начинается с гласной *i* — нужно *an* ice cream, а не a.",
        "brief": "Нужно *an* ice cream."
       },
       {
        "s": "Look! A garden!",
        "ok": true,
        "why": "*garden* начинается с буквы *g* → *a* garden. Всё верно.",
        "brief": "*a* garden — верно."
       },
       {
        "s": "It's an banana.",
        "ok": false,
        "why": "*banana* начинается с буквы *b* — это не гласная. Нужно *a* banana, а не an.",
        "brief": "Нужно *a* banana."
       }
      ],
      "why": "*an* — перед гласной: a, e, i, o, u. *a* — перед другими буквами."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее!",
   "hint": "Перед гласной (*a, e, i, o, u*) — *an*. Перед другими буквами — *a*.",
   "items": [
    {
     "ru": "Это стул.",
     "words": [
      "it's",
      "a",
      "chair"
     ],
     "extra": [
      "an"
     ],
     "answer": "It's a chair.",
     "why": "*chair* начинается с буквы *c* → *a* chair.",
     "extraWhy": {
      "an": "*chair* начинается с буквы *c* — нужно *a*, а не an."
     },
     "retry": {
      "ru": "Это кровать.",
      "words": [
       "it's",
       "a",
       "bed"
      ],
      "extra": [
       "an"
      ],
      "answer": "It's a bed.",
      "why": "*bed* начинается с буквы *b* → *a* bed.",
      "extraWhy": {
       "an": "*bed* начинается с буквы *b* — нужно *a*, а не an."
      }
     }
    },
    {
     "ru": "Возьми яблоко!",
     "words": [
      "have",
      "an",
      "apple"
     ],
     "extra": [
      "a"
     ],
     "answer": "Have an apple!",
     "why": "*apple* начинается с гласной *a* → *an* apple.",
     "extraWhy": {
      "a": "*apple* начинается с гласной *a* — нужно *an*, а не a."
     },
     "retry": {
      "ru": "Возьми яйцо!",
      "words": [
       "have",
       "an",
       "egg"
      ],
      "extra": [
       "a"
      ],
      "answer": "Have an egg!",
      "why": "*egg* начинается с гласной *e* → *an* egg.",
      "extraWhy": {
       "a": "*egg* начинается с гласной *e* — нужно *an*, а не a."
      }
     }
    },
    {
     "ru": "У меня есть кукла.",
     "words": [
      "I've",
      "got",
      "a",
      "doll"
     ],
     "extra": [
      "an"
     ],
     "answer": "I've got a doll.",
     "why": "*doll* начинается с буквы *d* → *a* doll.",
     "extraWhy": {
      "an": "*doll* начинается с буквы *d* — нужно *a*, а не an."
     },
     "retry": {
      "ru": "У меня есть мяч.",
      "words": [
       "I've",
       "got",
       "a",
       "ball"
      ],
      "extra": [
       "an"
      ],
      "answer": "I've got a ball.",
      "why": "*ball* начинается с буквы *b* → *a* ball.",
      "extraWhy": {
       "an": "*ball* начинается с буквы *b* — нужно *a*, а не an."
      }
     }
    }
   ]
  }
 ]
};
