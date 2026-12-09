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
  "rule": "Когда говорим про *один* предмет, перед ним ставим маленькое слово *a* или *an*. По-русски его не переводим.\n*a* — если слово начинается не с гласной: a chair, a banana.\n*an* — если слово начинается с гласной *a, e, i, o, u*: an apple, an egg.",
  "table": {
   "head": [
    "*a*",
    "*an* (a, e, i, o, u)"
   ],
   "rows": [
    [
     "a chair",
     "an apple"
    ],
    [
     "a radio",
     "an egg"
    ],
    [
     "a banana",
     "an island"
    ],
    [
     "a teddy bear",
     "an ice cream"
    ]
   ]
  },
  "note": "Скажи вслух: «a apple» — язык спотыкается, а «an apple» — легко!",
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
       },
       {
        "t": "apple",
        "c": 1,
        "why": "*apple* начинается с гласной *a* → *an* apple."
       }
      ]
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
   "type": "choice",
   "title": "Как правильно сказать?",
   "say": "Выбери правильное предложение.",
   "hint": "Перед гласной (*a, e, i, o, u*) — *an*. Перед другими буквами — *a*.",
   "items": [
    {
     "q": "Это яйцо.",
     "opts": [
      {
       "t": "It's an egg.",
       "ok": true,
       "why": "*egg* начинается с гласной *e* → *an* egg."
      },
      {
       "t": "It's a egg.",
       "why": "Перед гласной *e* нужно *an*: an egg."
      }
     ],
     "retry": {
      "q": "Это яблоко.",
      "opts": [
       {
        "t": "It's an apple.",
        "ok": true,
        "why": "*apple* начинается с гласной *a* → *an* apple."
       },
       {
        "t": "It's a apple.",
        "why": "Перед гласной *a* нужно *an*: an apple."
       }
      ]
     }
    },
    {
     "q": "Это банан.",
     "opts": [
      {
       "t": "It's a banana.",
       "ok": true,
       "why": "*banana* начинается с буквы *b* → *a* banana."
      },
      {
       "t": "It's an banana.",
       "why": "*banana* начинается не с гласной — *an* тут не нужно, нужно *a* banana."
      }
     ],
     "retry": {
      "q": "Это бургер.",
      "opts": [
       {
        "t": "It's a burger.",
        "ok": true,
        "why": "*burger* начинается с буквы *b* → *a* burger."
       },
       {
        "t": "It's an burger.",
        "why": "*burger* начинается не с гласной — *an* тут не нужно, нужно *a* burger."
       }
      ]
     }
    },
    {
     "q": "Смотри! Остров!",
     "opts": [
      {
       "t": "Look! An island!",
       "ok": true,
       "why": "*island* начинается с гласной *i* → *an* island."
      },
      {
       "t": "Look! A island!",
       "why": "Перед гласной *i* нужно *an*: an island."
      }
     ],
     "retry": {
      "q": "Смотри! Слон!",
      "opts": [
       {
        "t": "Look! An elephant!",
        "ok": true,
        "why": "*elephant* начинается с гласной *e* → *an* elephant."
       },
       {
        "t": "Look! A elephant!",
        "why": "Перед гласной *e* нужно *an*: an elephant."
       }
      ]
     }
    },
    {
     "q": "Смотри! Сад!",
     "opts": [
      {
       "t": "Look! A garden!",
       "ok": true,
       "why": "*garden* начинается с буквы *g* → *a* garden."
      },
      {
       "t": "Look! An garden!",
       "why": "*garden* начинается не с гласной — *an* тут не нужно, нужно *a* garden."
      }
     ],
     "retry": {
      "q": "Смотри! Рыбка!",
      "opts": [
       {
        "t": "Look! A fish!",
        "ok": true,
        "why": "*fish* начинается с буквы *f* → *a* fish."
       },
       {
        "t": "Look! An fish!",
        "why": "*fish* начинается не с гласной — *an* тут не нужно, нужно *a* fish."
       }
      ]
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
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Перед гласной (*a, e, i, o, u*) — *an*. Перед другими буквами — *a*.",
   "items": [
    {
     "s": "It's a egg.",
     "bad": 1,
     "fix": [
      "an"
     ],
     "opts": [
      "an"
     ],
     "why": "*egg* начинается с гласной *e* → *an* egg.",
     "pick": {
      "2": "Ошибка не в самом слове, а в маленьком слове перед ним."
     },
     "retry": {
      "s": "It's a apple.",
      "bad": 1,
      "fix": [
       "an"
      ],
      "opts": [
       "an"
      ],
      "why": "*apple* начинается с гласной *a* → *an* apple.",
      "pick": {
       "2": "Ошибка не в самом слове, а в маленьком слове перед ним."
      }
     }
    },
    {
     "s": "Look! An garden!",
     "bad": 1,
     "fix": [
      "A"
     ],
     "opts": [
      "A"
     ],
     "why": "*garden* начинается с буквы *g* → *a* garden.",
     "pick": {
      "2": "Ошибка не в самом слове, а в маленьком слове перед ним."
     },
     "retry": {
      "s": "Look! A island!",
      "bad": 1,
      "fix": [
       "An"
      ],
      "opts": [
       "An"
      ],
      "why": "*island* начинается с гласной *i* → *an* island.",
      "pick": {
       "2": "Ошибка не в самом слове, а в маленьком слове перед ним."
      }
     }
    },
    {
     "s": "I've got an doll.",
     "bad": 2,
     "fix": [
      "a"
     ],
     "opts": [
      "a"
     ],
     "why": "*doll* начинается с буквы *d* → *a* doll.",
     "pick": {
      "3": "Ошибка не в самом слове, а в маленьком слове перед ним."
     },
     "retry": {
      "s": "I've got an radio.",
      "bad": 2,
      "fix": [
       "a"
      ],
      "opts": [
       "a"
      ],
      "why": "*radio* начинается с буквы *r* → *a* radio.",
      "pick": {
       "3": "Ошибка не в самом слове, а в маленьком слове перед ним."
      }
     }
    },
    {
     "s": "Can I have a ice cream, please?",
     "bad": 3,
     "fix": [
      "an"
     ],
     "opts": [
      "an"
     ],
     "why": "*ice cream* начинается с гласной *i* → *an* ice cream.",
     "pick": {
      "4": "Ошибка не в самом слове, а в маленьком слове перед ним."
     },
     "retry": {
      "s": "Can I have an burger, please?",
      "bad": 3,
      "fix": [
       "a"
      ],
      "opts": [
       "a"
      ],
      "why": "*burger* начинается с буквы *b* → *a* burger.",
      "pick": {
       "4": "Ошибка не в самом слове, а в маленьком слове перед ним."
      }
     }
    }
   ]
  }
 ]
};
