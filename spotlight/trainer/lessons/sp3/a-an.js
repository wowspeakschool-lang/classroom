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
    "title": "Один или много?",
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
      "*Молоко, вода*",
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
   ],
   "say": "Разложи слова по столбикам."
  },
  {
   "type": "dialogue",
   "title": "Ящик с игрушками",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Посмотри на первую букву следующего слова: *a, e, i, o, u* → *an*, другая буква → *a*. Много предметов — без a/an.",
   "items": [
    {
     "names": [
      "Lulu",
      "Larry"
     ],
     "scene": "Лулу показывает Ларри свой ящик с игрушками.",
     "lines": [
      {
       "who": 0,
       "t": "Larry, look at my toy box!"
      },
      {
       "who": 1,
       "t": "Wow! What's this?"
      },
      {
       "who": 0,
       "t": "It's ___ aeroplane.",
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
       ]
      },
      {
       "who": 1,
       "t": "And this is ___ rocking horse!",
       "opts": [
        {
         "t": "a",
         "ok": true,
         "why": "*rocking horse* начинается с согласной *r* → *a* rocking horse."
        },
        {
         "t": "an",
         "why": "*an* — только перед гласной (a, e, i, o, u). *r* — согласная, поэтому *a* rocking horse."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes! And I've got ___ dolls.",
       "opts": [
        {
         "t": "three",
         "ok": true,
         "why": "Кукол много (doll*s*) — без a: three dolls."
        },
        {
         "t": "a",
         "why": "*a* — только для одного предмета. А *dolls* — много кукол, поэтому three dolls."
        }
       ]
      },
      {
       "who": 1,
       "t": "Look, Lulu! It's ___ elephant!",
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
       ]
      }
     ],
     "why": "*a* — перед согласной: a rocking horse, a ball. *an* — перед гласной: an aeroplane, an elephant. Много предметов — без a/an: three dolls.",
     "retry": {
      "names": [
       "Nanny Shine",
       "Larry"
      ],
      "scene": "Нэнни Шайн спрашивает Ларри, что у него в сумке.",
      "lines": [
       {
        "who": 0,
        "t": "Larry, what's in your bag?"
       },
       {
        "who": 1,
        "t": "It's ___ ball.",
        "opts": [
         {
          "t": "a",
          "ok": true,
          "why": "*ball* начинается с согласной *b* → *a* ball."
         },
         {
          "t": "an",
          "why": "*an* — только перед гласной (a, e, i, o, u). *b* — согласная, поэтому *a* ball."
         }
        ]
       },
       {
        "who": 0,
        "t": "And what's this?"
       },
       {
        "who": 1,
        "t": "It's ___ orange. It's for Chuckles!",
        "opts": [
         {
          "t": "an",
          "ok": true,
          "why": "*orange* начинается с гласной *o* → *an* orange."
         },
         {
          "t": "a",
          "why": "Перед гласной *o* говорим не a, а *an*: an orange. Скажи «a orange» — язык спотыкается!"
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh, and you've got ___ cars!",
        "opts": [
         {
          "t": "two",
          "ok": true,
          "why": "Машинок много (car*s*) — без a: two cars."
         },
         {
          "t": "a",
          "why": "*a* — только для одного предмета. А *cars* — много машинок, поэтому two cars."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes! And this is ___ umbrella.",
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
      ],
      "why": "*a* — перед согласной: a ball. *an* — перед гласной: an orange, an umbrella. Много предметов — без a/an: two cars."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три карточки подходят, одна — нет.",
   "hint": "Смотри на первую букву: *a, e, i, o, u* → *an*, другая буква → *a*.",
   "items": [
    {
     "q": "Перед каким словом НЕ нужно *an*?",
     "cards": [
      {
       "t": "elephant",
       "why": "*elephant* начинается с гласной *e* → *an* elephant."
      },
      {
       "t": "aeroplane",
       "why": "*aeroplane* начинается с гласной *a* → *an* aeroplane."
      },
      {
       "t": "kite",
       "ok": true,
       "why": "*kite* начинается с согласной *k* — нужно не an, а *a*: a kite."
      },
      {
       "t": "egg",
       "why": "*egg* начинается с гласной *e* → *an* egg."
      }
     ],
     "why": "*an* — перед гласной: an elephant, an aeroplane, an egg. *kite* — на согласную *k*, поэтому *a* kite.",
     "retry": {
      "q": "Перед каким словом НЕ нужно *a*?",
      "cards": [
       {
        "t": "doll",
        "why": "*doll* начинается с согласной *d* → *a* doll."
       },
       {
        "t": "robot",
        "why": "*robot* начинается с согласной *r* → *a* robot."
       },
       {
        "t": "apple",
        "ok": true,
        "why": "*apple* начинается с гласной *a* — нужно не a, а *an*: an apple."
       },
       {
        "t": "teddy bear",
        "why": "*teddy bear* начинается с согласной *t* → *a* teddy bear."
       }
      ],
      "why": "*a* — перед согласной: a doll, a robot, a teddy bear. *apple* — на гласную *a*, поэтому *an* apple."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Нажми «Верно» или «Неверно» у каждого предложения.",
   "hint": "Проверь: первая буква слова — гласная или согласная? Предмет один? Его можно посчитать?",
   "items": [
    {
     "q": "Правильно ли сказано?",
     "why": "*a* — перед согласной, *an* — перед гласной (*a, e, i, o, u*). a/an — только с одним предметом. Много — без a/an; молоко, воду — *some*.",
     "rows": [
      {
       "s": "It's an elephant.",
       "ok": true,
       "why": "Всё верно: *elephant* — на гласную *e*, значит *an*.",
       "brief": "*e* — гласная → *an* elephant."
      },
      {
       "s": "I've got a balls.",
       "ok": false,
       "why": "*a* — только для одного предмета. Мячей много (*-s*) — без a: I've got balls / I've got two balls.",
       "brief": "Много — без a: I've got two balls."
      },
      {
       "s": "It's a umbrella.",
       "ok": false,
       "why": "*umbrella* — на гласную *u*, нужно *an*: It's an umbrella.",
       "brief": "*u* — гласная → *an* umbrella."
      },
      {
       "s": "It's a teddy bear.",
       "ok": true,
       "why": "Всё верно: *teddy bear* — на согласную *t*, значит *a*.",
       "brief": "*t* — согласная → *a* teddy bear."
      },
      {
       "s": "Can I have a milk, please?",
       "ok": false,
       "why": "Молоко не считают поштучно — a не ставим. Говорим *some*: Can I have some milk, please?",
       "brief": "Молоко не считают — *some* milk."
      }
     ],
     "retry": {
      "q": "Правильно ли сказано?",
      "why": "*a* — перед согласной, *an* — перед гласной (*a, e, i, o, u*). a/an — только с одним предметом. Много — без a/an; молоко, воду — *some*.",
      "rows": [
       {
        "s": "It's a rocking horse.",
        "ok": true,
        "why": "Всё верно: *rocking horse* — на согласную *r*, значит *a*.",
        "brief": "*r* — согласная → *a* rocking horse."
       },
       {
        "s": "It's an doll.",
        "ok": false,
        "why": "*doll* — на согласную *d*, нужно *a*: It's a doll.",
        "brief": "*d* — согласная → *a* doll."
       },
       {
        "s": "I've got a cars.",
        "ok": false,
        "why": "*a* — только для одного предмета. Машинок много (*-s*) — без a: I've got cars / I've got two cars.",
        "brief": "Много — без a: I've got two cars."
       },
       {
        "s": "It's an apple.",
        "ok": true,
        "why": "Всё верно: *apple* — на гласную *a*, значит *an*.",
        "brief": "*a* — гласная → *an* apple."
       },
       {
        "s": "Can I have a water, please?",
        "ok": false,
        "why": "Воду не считают поштучно — a не ставим. Говорим *some*: Can I have some water, please?",
        "brief": "Воду не считают — *some* water."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "*a* — перед согласной, *an* — перед гласной. Много предметов — без a/an.",
   "items": [
    {
     "ru": "У меня есть самолёт.",
     "words": [
      "I've",
      "got",
      "an",
      "aeroplane"
     ],
     "extra": [
      "a"
     ],
     "answer": "I've got an aeroplane.",
     "why": "*aeroplane* начинается с гласной *a* → *an* aeroplane.",
     "extraWhy": {
      "a": "*aeroplane* начинается с гласной *a* — нужно *an*, а не a."
     },
     "retry": {
      "ru": "У меня есть апельсин.",
      "words": [
       "I've",
       "got",
       "an",
       "orange"
      ],
      "extra": [
       "a"
      ],
      "answer": "I've got an orange.",
      "why": "*orange* начинается с гласной *o* → *an* orange.",
      "extraWhy": {
       "a": "*orange* начинается с гласной *o* — нужно *an*, а не a."
      }
     }
    },
    {
     "ru": "У меня есть плюшевый мишка.",
     "words": [
      "I've",
      "got",
      "a",
      "teddy bear"
     ],
     "extra": [
      "an"
     ],
     "answer": "I've got a teddy bear.",
     "why": "*teddy bear* начинается с согласной *t* → *a* teddy bear.",
     "extraWhy": {
      "an": "*teddy bear* начинается с согласной *t* — нужно *a*, а не an."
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
     "ru": "У меня три мяча.",
     "words": [
      "I've",
      "got",
      "three",
      "balls"
     ],
     "extra": [
      "a"
     ],
     "answer": "I've got three balls.",
     "why": "Мячей три — без a: three balls.",
     "extraWhy": {
      "a": "Мячей три — *a* не нужно. a — только для одного предмета."
     },
     "retry": {
      "ru": "У меня два робота.",
      "words": [
       "I've",
       "got",
       "two",
       "robots"
      ],
      "extra": [
       "a"
      ],
      "answer": "I've got two robots.",
      "why": "Роботов два — без a: two robots.",
      "extraWhy": {
       "a": "Роботов два — *a* не нужно. a — только для одного предмета."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Смотри на первую букву слова после *a* / *an*: *a, e, i, o, u* → *an*, другая буква → *a*.",
   "items": [
    {
     "task": "Нажми на все *a* и *an*, которые стоят неправильно.",
     "text": "Look at Lulu's toy box! It's a aeroplane. It's a teddy bear. It's an doll and it's an elephant.",
     "ok": [
      6,
      13
     ],
     "notes": {
      "6": "*aeroplane* — на гласную *a*, нужно *an*: an aeroplane.",
      "9": "*teddy bear* — на согласную *t*, *a* стоит правильно.",
      "13": "*doll* — на согласную *d*, нужно *a*: a doll.",
      "17": "*elephant* — на гласную *e*, *an* стоит правильно."
     },
     "why": "*a* — перед согласной: a teddy bear, a doll. *an* — перед гласной: an aeroplane, an elephant.",
     "retry": {
      "task": "Нажми на все *a* и *an*, которые стоят неправильно.",
      "text": "Look at Larry's things! It's an robot. It's an umbrella. It's a ball and it's a orange.",
      "ok": [
       5,
       15
      ],
      "notes": {
       "5": "*robot* — на согласную *r*, нужно *a*: a robot.",
       "8": "*umbrella* — на гласную *u*, *an* стоит правильно.",
       "11": "*ball* — на согласную *b*, *a* стоит правильно.",
       "15": "*orange* — на гласную *o*, нужно *an*: an orange."
      },
      "why": "*a* — перед согласной: a robot, a ball. *an* — перед гласной: an umbrella, an orange."
     }
    }
   ]
  }
 ]
};
