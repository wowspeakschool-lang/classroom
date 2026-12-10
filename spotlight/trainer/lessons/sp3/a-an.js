/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-a-an",
 "grade": 3,
 "group": "7-9",
 "module": "Module 4 · Come in and play!",
 "topic": "a/an",
 "title": "a / an",
 "memo": {
  "rule": "Перед *одним* предметом ставим маленькое слово {b:a} или {o:an}. По-русски его не переводим. Смотри на *первую букву* слова!",
  "table": {
   "head": [
    "{b:a} — если слово на\nлюбую другую букву",
    "{o:an} — если слово на\n*a, e, i, o, u*"
   ],
   "rows": [
    [
     "{b:a} *b*all\nмяч",
     "{o:an} *a*pple\nяблоко"
    ],
    [
     "{b:a} *d*oll\nкукла",
     "{o:an} *e*lephant\nслон"
    ],
    [
     "{b:a} *k*ite\nвоздушный змей",
     "{o:an} *i*ce cream\nмороженое"
    ],
    [
     "{b:a} *r*obot\nробот",
     "{o:an} *o*range\nапельсин"
    ],
    [
     "{b:a} *t*eddy bear\nплюшевый мишка",
     "{o:an} *u*mbrella\nзонтик"
    ]
   ]
  },
  "tables": [
   {
    "title": "Когда {b:a} / {o:an} *не* нужно",
    "head": [
     "",
     "Пример",
     "a / an?"
    ],
    "rows": [
     [
      "*Один*",
      "{b:a} ball\nмяч",
      "{g:ставим}"
     ],
     [
      "*Много*",
      "three ball{o:s}\nтри мяча",
      "{r:не ставим}"
     ],
     [
      "*Молоко, хлеб*",
      "{p:some} milk\nмолоко",
      "{r:не ставим},\nговорим {p:some}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "It's a apple.",
    "good": "It's an apple.",
    "why": "*apple* — на букву *a*, значит *an*."
   },
   {
    "bad": "This is an kite.",
    "good": "This is a kite.",
    "why": "*kite* — на букву *k*, значит *a*."
   },
   {
    "bad": "Can I have a milk, please?",
    "good": "Can I have some milk, please?",
    "why": "Молоко не считают — говорим *some*."
   }
  ],
  "remember": "Скажи вслух «a apple» — язык спотыкается! Поэтому перед *a, e, i, o, u* говорим {o:an}: {o:an} apple.",
  "examples": [
   {
    "en": "It's a doll.",
    "ru": "Это кукла."
   },
   {
    "en": "Look! It's an aeroplane.",
    "ru": "Смотри! Это самолёт."
   },
   {
    "en": "I've got an elephant.",
    "ru": "У меня есть слон."
   },
   {
    "en": "I've got three balls.",
    "ru": "У меня три мяча."
   },
   {
    "en": "Can I have some milk, please?",
    "ru": "Можно мне молока, пожалуйста?"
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
     "why": "a — перед согласной, an — перед гласной: a, e, i, o, u.",
     "cards": [
      {
       "t": "ball",
       "c": 0,
       "why": "*ball* начинается с согласной *b* → *a* ball."
      },
      {
       "t": "doll",
       "c": 0,
       "why": "*doll* начинается с согласной *d* → *a* doll."
      },
      {
       "t": "kite",
       "c": 0,
       "why": "*kite* начинается с согласной *k* → *a* kite."
      },
      {
       "t": "robot",
       "c": 0,
       "why": "*robot* начинается с согласной *r* → *a* robot."
      },
      {
       "t": "elephant",
       "c": 1,
       "why": "*elephant* начинается с гласной *e* → *an* elephant."
      },
      {
       "t": "aeroplane",
       "c": 1,
       "why": "*aeroplane* начинается с гласной *a* → *an* aeroplane."
      },
      {
       "t": "egg",
       "c": 1,
       "why": "*egg* начинается с гласной *e* → *an* egg."
      },
      {
       "t": "umbrella",
       "c": 1,
       "why": "*umbrella* начинается с гласной *u* → *an* umbrella."
      }
     ],
     "retry": {
      "cols": [
       "*a*",
       "*an*"
      ],
      "why": "a — перед согласной, an — перед гласной: a, e, i, o, u.",
      "cards": [
       {
        "t": "teddy bear",
        "c": 0,
        "why": "*teddy bear* начинается с согласной *t* → *a* teddy bear."
       },
       {
        "t": "car",
        "c": 0,
        "why": "*car* начинается с согласной *c* → *a* car."
       },
       {
        "t": "pencil case",
        "c": 0,
        "why": "*pencil case* начинается с согласной *p* → *a* pencil case."
       },
       {
        "t": "rocking horse",
        "c": 0,
        "why": "*rocking horse* начинается с согласной *r* → *a* rocking horse."
       },
       {
        "t": "apple",
        "c": 1,
        "why": "*apple* начинается с гласной *a* → *an* apple."
       },
       {
        "t": "orange",
        "c": 1,
        "why": "*orange* начинается с гласной *o* → *an* orange."
       },
       {
        "t": "octopus",
        "c": 1,
        "why": "*octopus* начинается с гласной *o* → *an* octopus."
       },
       {
        "t": "ice cream",
        "c": 1,
        "why": "*ice cream* начинается с гласной *i* → *an* ice cream."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери a или an",
   "hint": "Перед гласной (*a, e, i, o, u*) — *an*. Перед согласной — *a*.",
   "items": [
    {
     "q": "It's ___ aeroplane.",
     "opts": [
      {
       "t": "an",
       "ok": true,
       "why": "*aeroplane* начинается с гласной *a* → *an* aeroplane."
      },
      {
       "t": "a",
       "why": "Перед гласной *a* говорим не a, а *an*: an aeroplane. Скажи «a aeroplane» — язык спотыкается!"
      }
     ],
     "retry": {
      "q": "It's ___ octopus.",
      "opts": [
       {
        "t": "an",
        "ok": true,
        "why": "*octopus* начинается с гласной *o* → *an* octopus."
       },
       {
        "t": "a",
        "why": "Перед гласной *o* говорим не a, а *an*: an octopus. Скажи «a octopus» — язык спотыкается!"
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
       "why": "*teddy bear* начинается с согласной *t* → *a* teddy bear."
      },
      {
       "t": "an",
       "why": "*an* — только перед гласной (a, e, i, o, u). *t* — согласная, поэтому *a* teddy bear."
      }
     ],
     "retry": {
      "q": "I've got ___ kite.",
      "opts": [
       {
        "t": "a",
        "ok": true,
        "why": "*kite* начинается с согласной *k* → *a* kite."
       },
       {
        "t": "an",
        "why": "*an* — только перед гласной (a, e, i, o, u). *k* — согласная, поэтому *a* kite."
       }
      ]
     }
    },
    {
     "q": "Look! It's ___ elephant.",
     "opts": [
      {
       "t": "an",
       "ok": true,
       "why": "*elephant* начинается с гласной *e* → *an* elephant."
      },
      {
       "t": "a",
       "why": "Перед гласной *e* говорим не a, а *an*: an elephant. Скажи «a elephant» — язык спотыкается!"
      }
     ],
     "retry": {
      "q": "Look! It's ___ umbrella.",
      "opts": [
       {
        "t": "an",
        "ok": true,
        "why": "*umbrella* начинается с гласной *u* → *an* umbrella."
       },
       {
        "t": "a",
        "why": "Перед гласной *u* говорим не a, а *an*: an umbrella. Скажи «a umbrella» — язык спотыкается!"
       }
      ]
     }
    },
    {
     "q": "This is ___ robot.",
     "opts": [
      {
       "t": "a",
       "ok": true,
       "why": "*robot* начинается с согласной *r* → *a* robot."
      },
      {
       "t": "an",
       "why": "*an* — только перед гласной (a, e, i, o, u). *r* — согласная, поэтому *a* robot."
      }
     ],
     "retry": {
      "q": "This is ___ doll.",
      "opts": [
       {
        "t": "a",
        "ok": true,
        "why": "*doll* начинается с согласной *d* → *a* doll."
       },
       {
        "t": "an",
        "why": "*an* — только перед гласной (a, e, i, o, u). *d* — согласная, поэтому *a* doll."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Один или много? Выбери",
   "say": "a / an — только для одного предмета, который можно посчитать.",
   "hint": "Один предмет — *a/an*. Много — без a/an, с *-s*: two balls. Молоко, вода, хлеб — *some*.",
   "items": [
    {
     "q": "I've got three ___.",
     "opts": [
      {
       "t": "balls",
       "ok": true,
       "why": "Мячей три — значит без a, и на конце *-s*: three balls."
      },
      {
       "t": "a balls",
       "why": "*a* — только для одного предмета. Мячей много — a не нужно."
      },
      {
       "t": "a ball",
       "why": "a ball — это один мяч, а их три: three *balls*."
      }
     ],
     "retry": {
      "q": "I can see two ___.",
      "opts": [
       {
        "t": "elephants",
        "ok": true,
        "why": "Слонов два — без an, и на конце *-s*: two elephants."
       },
       {
        "t": "an elephants",
        "why": "*an* — только для одного. Слонов два — an не нужно."
       },
       {
        "t": "an elephant",
        "why": "an elephant — это один слон, а их два: two *elephants*."
       }
      ]
     }
    },
    {
     "q": "Can I have ___ milk, please?",
     "opts": [
      {
       "t": "some",
       "ok": true,
       "why": "Молоко не считают поштучно, поэтому не a, а *some*: some milk."
      },
      {
       "t": "a",
       "why": "«Одно молоко» не бывает — его не считают. Нужно *some* milk."
      },
      {
       "t": "an",
       "why": "*an* — только для одного предмета, а молоко не считают. Нужно *some* milk."
      }
     ],
     "retry": {
      "q": "Can I have ___ bread, please?",
      "opts": [
       {
        "t": "some",
        "ok": true,
        "why": "Хлеб не считают поштучно, поэтому не a, а *some*: some bread."
       },
       {
        "t": "a",
        "why": "«Один хлеб» по-английски не говорят. Нужно *some* bread."
       },
       {
        "t": "an",
        "why": "*an* — только для одного предмета, а хлеб не считают. Нужно *some* bread."
       }
      ]
     }
    },
    {
     "q": "I've got ___ apple.",
     "opts": [
      {
       "t": "an",
       "ok": true,
       "why": "Яблоко одно, и *apple* начинается с гласной *a* → *an* apple."
      },
      {
       "t": "a",
       "why": "*apple* начинается с гласной *a* — нужно *an*."
      },
      {
       "t": "some",
       "why": "*some* — для того, что не считают (some milk). Яблоко одно — *an* apple."
      }
     ],
     "retry": {
      "q": "I've got ___ egg.",
      "opts": [
       {
        "t": "an",
        "ok": true,
        "why": "Яйцо одно, и *egg* начинается с гласной *e* → *an* egg."
       },
       {
        "t": "a",
        "why": "*egg* начинается с гласной *e* — нужно *an*."
       },
       {
        "t": "some",
        "why": "*some* — для того, что не считают (some milk). Яйцо одно — *an* egg."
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
   "hint": "*a* — перед согласной, *an* — перед гласной. Много предметов — без a/an.",
   "items": [
    {
     "ru": "Это слон.",
     "words": [
      "it's",
      "an",
      "elephant"
     ],
     "extra": [
      "a"
     ],
     "answer": "It's an elephant.",
     "why": "*elephant* начинается с гласной *e* → *an* elephant.",
     "extraWhy": {
      "a": "*elephant* начинается с гласной *e* — нужно *an*, а не a."
     },
     "retry": {
      "ru": "Это апельсин.",
      "words": [
       "it's",
       "an",
       "orange"
      ],
      "extra": [
       "a"
      ],
      "answer": "It's an orange.",
      "why": "*orange* начинается с гласной *o* → *an* orange.",
      "extraWhy": {
       "a": "*orange* начинается с гласной *o* — нужно *an*, а не a."
      }
     }
    },
    {
     "ru": "У меня есть воздушный змей.",
     "words": [
      "I've",
      "got",
      "a",
      "kite"
     ],
     "extra": [
      "an"
     ],
     "answer": "I've got a kite.",
     "why": "*kite* начинается с согласной *k* → *a* kite.",
     "extraWhy": {
      "an": "*kite* начинается с согласной *k* — нужно *a*, а не an."
     },
     "retry": {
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
      "why": "*doll* начинается с согласной *d* → *a* doll.",
      "extraWhy": {
       "an": "*doll* начинается с согласной *d* — нужно *a*, а не an."
      }
     }
    },
    {
     "ru": "У меня два мяча.",
     "words": [
      "I've",
      "got",
      "two",
      "balls"
     ],
     "extra": [
      "a"
     ],
     "answer": "I've got two balls.",
     "why": "Мячей два — без a: two balls.",
     "extraWhy": {
      "a": "Мячей два — *a* не нужно. a — только для одного предмета."
     },
     "retry": {
      "ru": "У меня три робота.",
      "words": [
       "I've",
       "got",
       "three",
       "robots"
      ],
      "extra": [
       "a"
      ],
      "answer": "I've got three robots.",
      "why": "Роботов три — без a: three robots.",
      "extraWhy": {
       "a": "Роботов три — *a* не нужно. a — только для одного предмета."
      }
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Перед гласной — *an*, перед согласной — *a*. Молоко, хлеб — *some*.",
   "items": [
    {
     "s": "It's a umbrella.",
     "bad": 1,
     "fix": [
      "an"
     ],
     "opts": [
      "an",
      "some"
     ],
     "why": "*umbrella* начинается с гласной *u* → *an* umbrella.",
     "wrong": [
      {
       "a": [
        "some"
       ],
       "why": "Зонтик — один предмет, его можно посчитать. *some* тут не нужно."
      }
     ],
     "retry": {
      "s": "It's a apple.",
      "bad": 1,
      "fix": [
       "an"
      ],
      "opts": [
       "an",
       "some"
      ],
      "why": "*apple* начинается с гласной *a* → *an* apple.",
      "wrong": [
       {
        "a": [
         "some"
        ],
        "why": "Яблоко одно, его можно посчитать. *some* тут не нужно."
       }
      ]
     }
    },
    {
     "s": "This is an kite.",
     "bad": 2,
     "fix": [
      "a"
     ],
     "opts": [
      "a",
      "some"
     ],
     "why": "*kite* начинается с согласной *k* → *a* kite.",
     "wrong": [
      {
       "a": [
        "some"
       ],
       "why": "Змей один, его можно посчитать. *some* тут не нужно."
      }
     ],
     "retry": {
      "s": "This is an ball.",
      "bad": 2,
      "fix": [
       "a"
      ],
      "opts": [
       "a",
       "some"
      ],
      "why": "*ball* начинается с согласной *b* → *a* ball.",
      "wrong": [
       {
        "a": [
         "some"
        ],
        "why": "Мяч один, его можно посчитать. *some* тут не нужно."
       }
      ]
     }
    },
    {
     "s": "Can I have a milk, please?",
     "bad": 3,
     "fix": [
      "some"
     ],
     "opts": [
      "some",
      "an"
     ],
     "why": "Молоко не считают поштучно — *some* milk.",
     "wrong": [
      {
       "a": [
        "an"
       ],
       "why": "*an* — тоже только для одного предмета, а молоко не считают."
      }
     ],
     "retry": {
      "s": "I've got a bread.",
      "bad": 2,
      "fix": [
       "some"
      ],
      "opts": [
       "some",
       "an"
      ],
      "why": "Хлеб не считают поштучно — *some* bread.",
      "wrong": [
       {
        "a": [
         "an"
        ],
        "why": "*an* — тоже только для одного предмета, а хлеб не считают."
       }
      ]
     }
    },
    {
     "s": "Look! It's a octopus.",
     "bad": 2,
     "fix": [
      "an"
     ],
     "opts": [
      "an",
      "some"
     ],
     "why": "*octopus* начинается с гласной *o* → *an* octopus.",
     "wrong": [
      {
       "a": [
        "some"
       ],
       "why": "Осьминог один, его можно посчитать. *some* тут не нужно."
      }
     ],
     "retry": {
      "s": "Look! It's a egg.",
      "bad": 2,
      "fix": [
       "an"
      ],
      "opts": [
       "an",
       "some"
      ],
      "why": "*egg* начинается с гласной *e* → *an* egg.",
      "wrong": [
       {
        "a": [
         "some"
        ],
        "why": "Яйцо одно, его можно посчитать. *some* тут не нужно."
       }
      ]
     }
    }
   ]
  }
 ]
};
