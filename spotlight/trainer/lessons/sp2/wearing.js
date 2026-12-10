/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp2-wearing",
 "grade": 2,
 "group": "7-9",
 "module": "Module 5 · My Holidays!",
 "topic": "Present Continuous",
 "title": "I'm wearing…",
 "memo": {
  "rule": "Что на ком надето *сейчас* — говорим wear{o:ing}, а перед ним {b:I'm}, {b:He's}, {b:She's}.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "Я",
     "{b:I'm} wear{o:ing} {p:my} hat.\nНа мне шляпа."
    ],
    [
     "Он",
     "{b:He's} wear{o:ing} {p:his} jacket.\nНа нём куртка."
    ],
    [
     "Она",
     "{b:She's} wear{o:ing} {p:her} coat.\nНа ней пальто."
    ],
    [
     "Имя",
     "Chuckles {b:is} wear{o:ing} a T-shirt.\nНа Чаклзе футболка."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Lulu am wearing her dress.",
    "good": "Lulu is wearing her dress.",
    "why": "С именем — *is*."
   },
   {
    "bad": "Chuckles is wear my shorts.",
    "good": "Chuckles is wearing my shorts.",
    "why": "Нужно *wearing*, с -ing."
   },
   {
    "bad": "He wearing his hat.",
    "good": "He's wearing his hat.",
    "why": "Без *'s* нельзя."
   }
  ],
  "remember": "Пары: {b:I'm} — {p:my} · {b:He's} — {p:his} · {b:She's} — {p:her}.",
  "note": "I'm = I am, He's = he is, She's = she is.",
  "examples": [
   {
    "en": "Look! I'm wearing my hat!",
    "ru": "Смотри! Я в своей шляпе!"
   },
   {
    "en": "He's wearing his blue jacket.",
    "ru": "Он в своей синей куртке."
   },
   {
    "en": "She's wearing her red coat.",
    "ru": "Она в своём красном пальто."
   },
   {
    "en": "Chuckles is wearing a yellow T-shirt!",
    "ru": "Чаклз в жёлтой футболке!"
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Чьи вещи?",
   "say": "Каждый надел свои вещи. Разложи карточки по столбикам.",
   "hint": "I'm — *my*, He's — *his*, She's — *her*.",
   "items": [
    {
     "cols": [
      "*I'm* wearing",
      "*He's* wearing",
      "*She's* wearing"
     ],
     "cards": [
      {
       "t": "my hat",
       "c": 0,
       "why": "Про себя — *I'm* wearing *my* hat."
      },
      {
       "t": "his jacket",
       "c": 1,
       "why": "*his* — его: *He's* wearing *his* jacket."
      },
      {
       "t": "her coat",
       "c": 2,
       "why": "*her* — её: *She's* wearing *her* coat."
      },
      {
       "t": "my shoes",
       "c": 0,
       "why": "Про себя — *I'm* wearing *my* shoes."
      },
      {
       "t": "his shorts",
       "c": 1,
       "why": "*his* — его: *He's* wearing *his* shorts."
      },
      {
       "t": "her skirt",
       "c": 2,
       "why": "*her* — её: *She's* wearing *her* skirt."
      }
     ],
     "why": "I'm wearing *my* …, He's wearing *his* …, She's wearing *her* … .",
     "retry": {
      "cols": [
       "*I'm* wearing",
       "*He's* wearing",
       "*She's* wearing"
      ],
      "cards": [
       {
        "t": "my T-shirt",
        "c": 0,
        "why": "Про себя — *I'm* wearing *my* T-shirt."
       },
       {
        "t": "his jeans",
        "c": 1,
        "why": "*his* — его: *He's* wearing *his* jeans."
       },
       {
        "t": "her dress",
        "c": 2,
        "why": "*her* — её: *She's* wearing *her* dress."
       },
       {
        "t": "my socks",
        "c": 0,
        "why": "Про себя — *I'm* wearing *my* socks."
       },
       {
        "t": "his hat",
        "c": 1,
        "why": "*his* — его: *He's* wearing *his* hat."
       },
       {
        "t": "her jacket",
        "c": 2,
        "why": "*her* — её: *She's* wearing *her* jacket."
       }
      ],
      "why": "I'm wearing *my* …, He's wearing *his* …, She's wearing *her* … ."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Кто что надел?",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Перед *wearing* — *I'm*, *He's*, *She's* или имя + *is*. Пары: I'm — *my*, He's — *his*, She's — *her*.",
   "items": [
    {
     "names": [
      "Lulu",
      "Larry"
     ],
     "scene": "Лулу и Ларри идут на пляж.",
     "lines": [
      {
       "who": 0,
       "t": "Look, Larry! ___ wearing my new hat!",
       "opts": [
        {
         "t": "I'm",
         "ok": true,
         "why": "Лулу говорит про себя — *I'm* wearing."
        },
        {
         "t": "I",
         "why": "Пропало *'m*. Перед wearing нужно *I'm* (I am)."
        }
       ]
      },
      {
       "who": 1,
       "t": "Nice! And look at Chuckles! ___ wearing my T-shirt!",
       "opts": [
        {
         "t": "He's",
         "ok": true,
         "why": "Chuckles — он, значит *He's* wearing."
        },
        {
         "t": "She's",
         "why": "*She's* — про девочку. Chuckles — он: *He's* wearing."
        },
        {
         "t": "He",
         "why": "Пропало *'s*. Нужно *He's* (he is) wearing."
        }
       ]
      },
      {
       "who": 0,
       "t": "Ha-ha! And Nanny Shine is ___ her big sunglasses!",
       "opts": [
        {
         "t": "wearing",
         "ok": true,
         "why": "После *is* — *wearing*: Nanny Shine is wearing her sunglasses."
        },
        {
         "t": "wear",
         "why": "После *is* нужно *wearing*, а не wear."
        },
        {
         "t": "wears",
         "why": "После *is* нужно *wearing*, а не wears."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes! And she's wearing ___ red dress.",
       "opts": [
        {
         "t": "her",
         "ok": true,
         "why": "Nanny Shine — она, *she's* wearing *her* dress."
        },
        {
         "t": "his",
         "why": "*his* — его (про мальчика). Nanny Shine — она: *her* dress."
        }
       ]
      }
     ],
     "why": "I'm wearing my …, He's wearing his …, She's wearing her … . После is — *wearing*.",
     "retry": {
      "names": [
       "Mum",
       "Lulu"
      ],
      "scene": "Утро. На улице холодно. Мама проверяет, кто как оделся.",
      "lines": [
       {
        "who": 0,
        "t": "It's cold today, Lulu!"
       },
       {
        "who": 1,
        "t": "It's OK, Mum! ___ wearing my coat!",
        "opts": [
         {
          "t": "I'm",
          "ok": true,
          "why": "Лулу говорит про себя — *I'm* wearing."
         },
         {
          "t": "I",
          "why": "Пропало *'m*. Перед wearing нужно *I'm* (I am)."
         }
        ]
       },
       {
        "who": 0,
        "t": "Good! And Larry? Oh no! ___ wearing his shorts!",
        "opts": [
         {
          "t": "He's",
          "ok": true,
          "why": "Larry — он, значит *He's* wearing."
         },
         {
          "t": "She's",
          "why": "*She's* — про девочку. Larry — он: *He's* wearing."
         },
         {
          "t": "He",
          "why": "Пропало *'s*. Нужно *He's* (he is) wearing."
         }
        ]
       },
       {
        "who": 1,
        "t": "Look! Grandpa is ___ his hat and coat.",
        "opts": [
         {
          "t": "wearing",
          "ok": true,
          "why": "После *is* — *wearing*: Grandpa is wearing his hat and coat."
         },
         {
          "t": "wear",
          "why": "После *is* нужно *wearing*, а не wear."
         },
         {
          "t": "wears",
          "why": "После *is* нужно *wearing*, а не wears."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes! And Grandma is wearing ___ green jacket.",
        "opts": [
         {
          "t": "her",
          "ok": true,
          "why": "Grandma — она, значит *her* jacket."
         },
         {
          "t": "his",
          "why": "*his* — его (про мальчика или мужчину). Grandma — она: *her* jacket."
         }
        ]
       }
      ],
      "why": "I'm wearing my …, He's wearing his …, She's wearing her … . После is — *wearing*."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки в рассказе",
   "hint": "Проверь слово перед *wearing* и само *wearing*. С I — *am*, с именем (Lulu, Chuckles) — *is*.",
   "items": [
    {
     "task": "Ларри рассказывает про фото. В рассказе две ошибки. Нажми на неправильные слова.",
     "text": "This is my photo. I'm wearing my green jacket. Lulu am wearing her pink dress. Chuckles is wear my blue shorts!",
     "ok": [
      10,
      17
     ],
     "notes": {
      "6": "*my* — правильно: I'm wearing *my* jacket.",
      "10": "*am* — только с I. Lulu — она: *Lulu is* wearing.",
      "12": "*her* — правильно: Lulu — она, *her* dress.",
      "16": "*is* — правильно: Chuckles is wearing.",
      "17": "После *is* нужно *wearing*: Chuckles is wearing."
     },
     "why": "I'm wearing …, Lulu *is* wearing …, Chuckles *is* wearing … . Всегда *wearing*, не wear.",
     "retry": {
      "task": "Лулу рассказывает про свой день рождения. В рассказе две ошибки. Нажми на неправильные слова.",
      "text": "It's my birthday! I'm wearing my new dress. Larry am wearing his blue jacket. Grandma is wear her red hat.",
      "ok": [
       9,
       16
      ],
      "notes": {
       "5": "*my* — правильно: I'm wearing *my* dress.",
       "9": "*am* — только с I. Larry — он: *Larry is* wearing.",
       "11": "*his* — правильно: Larry — он, *his* jacket.",
       "15": "*is* — правильно: Grandma is wearing.",
       "16": "После *is* нужно *wearing*: Grandma is wearing."
      },
      "why": "I'm wearing …, Larry *is* wearing …, Grandma *is* wearing … . Всегда *wearing*, не wear."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери слово",
   "say": "Каждый надел свои вещи.",
   "hint": "Перед *wearing* — *I'm*, *He's*, *She's* или имя + *is*. Пары: I'm — *my*, He's — *his*, She's — *her*.",
   "items": [
    {
     "q": "Look at Larry! ___ wearing his new shoes.",
     "opts": [
      {
       "t": "He's",
       "ok": true,
       "why": "Larry — он: *He's* wearing."
      },
      {
       "t": "He",
       "why": "Пропало *'s*. Перед wearing нужно *He's* (he is)."
      },
      {
       "t": "His",
       "why": "*his* — «его» (his shoes). А перед wearing нужно *He's*."
      }
     ],
     "retry": {
      "q": "Look at Chuckles! ___ wearing a funny hat.",
      "opts": [
       {
        "t": "He's",
        "ok": true,
        "why": "Chuckles — он: *He's* wearing."
       },
       {
        "t": "He",
        "why": "Пропало *'s*. Перед wearing нужно *He's* (he is)."
       },
       {
        "t": "His",
        "why": "*his* — «его» (his hat). А перед wearing нужно *He's*."
       }
      ]
     }
    },
    {
     "q": "Lulu is wearing ___ yellow T-shirt.",
     "opts": [
      {
       "t": "her",
       "ok": true,
       "why": "Lulu — она, и футболка её: *her* T-shirt."
      },
      {
       "t": "his",
       "why": "*his* — его (про мальчика). Lulu — девочка: *her* T-shirt."
      },
      {
       "t": "she",
       "why": "*she* — «она», а нужно «её»: *her* T-shirt."
      }
     ],
     "retry": {
      "q": "Larry is wearing ___ green jacket.",
      "opts": [
       {
        "t": "his",
        "ok": true,
        "why": "Larry — он, и куртка его: *his* jacket."
       },
       {
        "t": "her",
        "why": "*her* — её (про девочку). Larry — мальчик: *his* jacket."
       },
       {
        "t": "he",
        "why": "*he* — «он», а нужно «его»: *his* jacket."
       }
      ]
     }
    },
    {
     "q": "I'm ___ my jeans.",
     "opts": [
      {
       "t": "wearing",
       "ok": true,
       "why": "После *I'm* — *wearing*: I'm wearing my jeans."
      },
      {
       "t": "wear",
       "why": "После *I'm* нужно *wearing*, а не wear."
      },
      {
       "t": "wears",
       "why": "После *I'm* нужно *wearing*, а не wears."
      }
     ],
     "retry": {
      "q": "She's ___ her red coat.",
      "opts": [
       {
        "t": "wearing",
        "ok": true,
        "why": "После *She's* — *wearing*: She's wearing her red coat."
       },
       {
        "t": "wear",
        "why": "После *She's* нужно *wearing*, а не wear."
       },
       {
        "t": "wears",
        "why": "После *She's* нужно *wearing*, а не wears."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини пары",
   "say": "Соедини русское предложение с английским.",
   "hint": "на мне — *I'm* wearing *my*, на нём — *He's* wearing *his*, на ней — *She's* wearing *her*.",
   "items": [
    {
     "pairs": [
      {
       "l": "На мне шляпа.",
       "r": "I'm wearing my hat.",
       "why": "На мне — про себя: *I'm* wearing *my* hat."
      },
      {
       "l": "На нём шляпа.",
       "r": "He's wearing his hat.",
       "why": "На нём — про него: *He's* wearing *his* hat."
      },
      {
       "l": "На ней шляпа.",
       "r": "She's wearing her hat.",
       "why": "На ней — про неё: *She's* wearing *her* hat."
      },
      {
       "l": "На Чаклзе шляпа.",
       "r": "Chuckles is wearing a hat.",
       "why": "Называем имя — ставим *is*: *Chuckles is* wearing a hat."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "На мне куртка.",
        "r": "I'm wearing my jacket.",
        "why": "На мне — про себя: *I'm* wearing *my* jacket."
       },
       {
        "l": "На нём куртка.",
        "r": "He's wearing his jacket.",
        "why": "На нём — про него: *He's* wearing *his* jacket."
       },
       {
        "l": "На ней куртка.",
        "r": "She's wearing her jacket.",
        "why": "На ней — про неё: *She's* wearing *her* jacket."
       },
       {
        "l": "На Лулу куртка.",
        "r": "Lulu is wearing a jacket.",
        "why": "Называем имя — ставим *is*: *Lulu is* wearing a jacket."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Кто (I'm / She's / Chuckles is) + *wearing* + чьё (my, her) или a + цвет + вещь.",
   "items": [
    {
     "ru": "Я в своих синих джинсах.",
     "words": [
      "I'm",
      "wearing",
      "my",
      "blue",
      "jeans"
     ],
     "extra": [
      "wear"
     ],
     "answer": "I'm wearing my blue jeans.",
     "why": "*I'm wearing* + *my* + цвет + вещь.",
     "wrong": [
      {
       "a": "I'm wearing my jeans blue",
       "why": "Цвет ставим перед вещью: *blue jeans*."
      }
     ],
     "extraWhy": {
      "wear": "Нужно *wearing*, а не wear: I'm wearing."
     },
     "retry": {
      "ru": "Она в своём красном пальто.",
      "words": [
       "She's",
       "wearing",
       "her",
       "red",
       "coat"
      ],
      "extra": [
       "his"
      ],
      "answer": "She's wearing her red coat.",
      "why": "*She's wearing* + *her* + цвет + вещь.",
      "wrong": [
       {
        "a": "She's wearing her coat red",
        "why": "Цвет ставим перед вещью: *red coat*."
       }
      ],
      "extraWhy": {
       "his": "Она — значит *her* coat, а не his."
      }
     }
    },
    {
     "ru": "Чаклз в жёлтой футболке!",
     "words": [
      "Chuckles",
      "is",
      "wearing",
      "a",
      "yellow",
      "T-shirt"
     ],
     "extra": [
      "am"
     ],
     "answer": "Chuckles is wearing a yellow T-shirt!",
     "why": "Называем имя — ставим *is*: Chuckles *is wearing* a yellow T-shirt.",
     "wrong": [
      {
       "a": "Chuckles is wearing a T-shirt yellow",
       "why": "Цвет ставим перед вещью: *yellow T-shirt*."
      }
     ],
     "extraWhy": {
      "am": "*am* — только с I. Chuckles — он: *is*."
     },
     "retry": {
      "ru": "Ларри в зелёной куртке.",
      "words": [
       "Larry",
       "is",
       "wearing",
       "a",
       "green",
       "jacket"
      ],
      "extra": [
       "am"
      ],
      "answer": "Larry is wearing a green jacket.",
      "why": "Называем имя — ставим *is*: Larry *is wearing* a green jacket.",
      "wrong": [
       {
        "a": "Larry is wearing a jacket green",
        "why": "Цвет ставим перед вещью: *green jacket*."
       }
      ],
      "extraWhy": {
       "am": "*am* — только с I. Larry — он: *is*."
      }
     }
    }
   ]
  }
 ]
};
