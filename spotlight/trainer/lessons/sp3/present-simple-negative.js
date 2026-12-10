/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-present-simple-negative",
 "grade": 3,
 "group": "7-9",
 "module": "Module 3 · All the things I like!",
 "topic": "Present Simple",
 "title": "I don't like / he doesn't like",
 "video": "7+/Free time+like -ing.mp4",
 "memo": {
  "rule": "Хотим сказать «*не* люблю» — ставим {r:don't} или {r:doesn't} перед *like*.",
  "table": {
   "head": [
    "",
    "{g:Люблю}",
    "{r:Не люблю}"
   ],
   "rows": [
    [
     "*I, you,*\n*we, they*",
     "I like eggs.\nЯ люблю яйца.",
     "I {r:don't} like eggs.\nЯ не люблю яйца."
    ],
    [
     "{b:he, she, it}",
     "She like{o:s} eggs.\nОна любит яйца.",
     "She {r:doesn't} like eggs.\nОна не любит яйца."
    ]
   ]
  },
  "tables": [
   {
    "title": "Коротко и полностью",
    "head": [
     "Коротко",
     "Полностью"
    ],
    "rows": [
     [
      "{r:don't}",
      "{r:do not}"
     ],
     [
      "{r:doesn't}",
      "{r:does not}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Lulu don't like milk.",
    "good": "Lulu doesn't like milk.",
    "why": "Лулу — она (*she*): *doesn't*."
   },
   {
    "bad": "Larry doesn't likes eggs.",
    "good": "Larry doesn't like eggs.",
    "why": "После *doesn't* -s у like не нужна."
   },
   {
    "bad": "I not like cheese.",
    "good": "I don't like cheese.",
    "why": "Одного not мало — нужно *don't*."
   }
  ],
  "remember": "Про одного — {r:doesn't} like. Буква -s ушла в doe{o:s}n't, поэтому у *like* её нет!",
  "examples": [
   {
    "en": "I don't like eggs. Yuk!",
    "ru": "Я не люблю яйца. Фу!"
   },
   {
    "en": "Lulu doesn't like milk.",
    "ru": "Лулу не любит молоко."
   },
   {
    "en": "We don't like burgers.",
    "ru": "Мы не любим бургеры."
   },
   {
    "en": "Chuckles doesn't like cheese.",
    "ru": "Чаклз не любит сыр."
   },
   {
    "en": "Larry does not like rice.",
    "ru": "Ларри не любит рис."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "don't или doesn't?",
   "say": "Какое слово встанет вместо точек? Разложи карточки.",
   "hint": "Про одного — he, she, it, Lulu, my cat — *doesn't*. I, you, we, they — *don't*.",
   "items": [
    {
     "cols": [
      "*don't*",
      "*doesn't*"
     ],
     "why": "*doesn't* — про одного: he, she, it, Lulu, my cat. *don't* — с I, you, we, they и когда их двое: Mum and Dad.",
     "cards": [
      {
       "t": "I … like eggs.",
       "c": 0,
       "why": "С *I* — *don't*: I don't like eggs."
      },
      {
       "t": "Lulu … like milk.",
       "c": 1,
       "why": "Лулу — она (*she*), поэтому *doesn't*: Lulu doesn't like milk."
      },
      {
       "t": "We … like cheese.",
       "c": 0,
       "why": "*We* — мы, нас много. Поэтому *don't*: We don't like cheese."
      },
      {
       "t": "My cat … like lemonade.",
       "c": 1,
       "why": "Кошка одна — это *it*, поэтому *doesn't*: My cat doesn't like lemonade."
      },
      {
       "t": "Mum and Dad … like burgers.",
       "c": 0,
       "why": "Мама и папа — их двое (*they*), поэтому *don't*: Mum and Dad don't like burgers."
      },
      {
       "t": "Chuckles … like chips.",
       "c": 1,
       "why": "Чаклз — он (*he*), поэтому *doesn't*: Chuckles doesn't like chips."
      },
      {
       "t": "You … like rice.",
       "c": 0,
       "why": "С *you* — *don't*: You don't like rice."
      }
     ],
     "retry": {
      "cols": [
       "*don't*",
       "*doesn't*"
      ],
      "why": "*doesn't* — про одного: he, she, it, Lulu, my cat. *don't* — с I, you, we, they и когда их двое: Mum and Dad.",
      "cards": [
       {
        "t": "They … like jelly.",
        "c": 0,
        "why": "*They* — они, их много. Поэтому *don't*: They don't like jelly."
       },
       {
        "t": "Larry … like eggs.",
        "c": 1,
        "why": "Ларри — он (*he*), поэтому *doesn't*: Larry doesn't like eggs."
       },
       {
        "t": "I … like chips.",
        "c": 0,
        "why": "С *I* — *don't*: I don't like chips."
       },
       {
        "t": "My dog … like apples.",
        "c": 1,
        "why": "Собака одна — это *it*, поэтому *doesn't*: My dog doesn't like apples."
       },
       {
        "t": "Larry and Lulu … like rice.",
        "c": 0,
        "why": "Ларри и Лулу — их двое (*they*), поэтому *don't*: Larry and Lulu don't like rice."
       },
       {
        "t": "Nanny Shine … like burgers.",
        "c": 1,
        "why": "Нэнни Шайн — она (*she*), поэтому *doesn't*: Nanny Shine doesn't like burgers."
       },
       {
        "t": "You … like cheese.",
        "c": 0,
        "why": "С *you* — *don't*: You don't like cheese."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Обед на пикнике",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Про себя (I) и про двоих — *don't*. Про одного (he, she) — *doesn't*. После doesn't — просто *like*.",
   "items": [
    {
     "names": [
      "Nanny Shine",
      "Lulu"
     ],
     "scene": "Нэнни Шайн раздаёт еду на пикнике, а Лулу подсказывает, кто что не любит.",
     "lines": [
      {
       "who": 0,
       "t": "Here's your milk, Lulu!"
      },
      {
       "who": 1,
       "t": "No, thank you! I ___ like milk.",
       "opts": [
        {
         "t": "don't",
         "ok": true,
         "why": "Про себя (*I*) — *don't*."
        },
        {
         "t": "doesn't",
         "why": "Про себя (*I*), поэтому не doesn't, а *don't*."
        },
        {
         "t": "not",
         "why": "Одного not мало: по-английски «не люблю» — *don't like*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Here's a cheese sandwich for Larry!"
      },
      {
       "who": 1,
       "t": "Oh no! Larry doesn't ___ cheese.",
       "opts": [
        {
         "t": "like",
         "ok": true,
         "why": "После *doesn't* — просто *like*, без -s."
        },
        {
         "t": "likes",
         "why": "После *doesn't* буква -s у like не нужна: она уже есть в does."
        }
       ]
      },
      {
       "who": 0,
       "t": "And eggs for Chuckles?"
      },
      {
       "who": 1,
       "t": "No! He ___ like eggs. He likes bananas!",
       "opts": [
        {
         "t": "doesn't",
         "ok": true,
         "why": "Чаклз — он (*he*) — *doesn't*."
        },
        {
         "t": "don't",
         "why": "Чаклз — он (*he*), поэтому не don't, а *doesn't*."
        },
        {
         "t": "isn't",
         "why": "*isn't* — это «не» от is: He isn't sad — «Он не грустный». А «не любит» — *doesn't like*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And burgers for Mum and Dad?"
      },
      {
       "who": 1,
       "t": "No, they ___ like burgers. Pizza, please!",
       "opts": [
        {
         "t": "don't",
         "ok": true,
         "why": "Мама и папа — их двое (*they*) — *don't*."
        },
        {
         "t": "doesn't",
         "why": "Мама и папа — их двое (*they*), поэтому не doesn't, а *don't*."
        }
       ]
      }
     ],
     "why": "Про одного (he, she, it) — *doesn't like*. С I, you, we, they — *don't like*. После don't и doesn't — просто *like*.",
     "retry": {
      "names": [
       "Mum",
       "Larry"
      ],
      "scene": "Мама собирает Ларри обед в школу.",
      "lines": [
       {
        "who": 0,
        "t": "Here's a cheese sandwich, Larry!"
       },
       {
        "who": 1,
        "t": "Thank you, Mum! But I ___ like cheese.",
        "opts": [
         {
          "t": "don't",
          "ok": true,
          "why": "Про себя (*I*) — *don't*."
         },
         {
          "t": "doesn't",
          "why": "Про себя (*I*), поэтому не doesn't, а *don't*."
         },
         {
          "t": "not",
          "why": "Одного not мало: по-английски «не люблю» — *don't like*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And here's an egg for Lulu."
       },
       {
        "who": 1,
        "t": "But Lulu doesn't ___ eggs!",
        "opts": [
         {
          "t": "like",
          "ok": true,
          "why": "После *doesn't* — просто *like*, без -s."
         },
         {
          "t": "likes",
          "why": "После *doesn't* буква -s у like не нужна: она уже есть в does."
         }
        ]
       },
       {
        "who": 0,
        "t": "Chips for Chuckles?"
       },
       {
        "who": 1,
        "t": "No, he ___ like chips. He likes bananas!",
        "opts": [
         {
          "t": "doesn't",
          "ok": true,
          "why": "Чаклз — он (*he*) — *doesn't*."
         },
         {
          "t": "don't",
          "why": "Чаклз — он (*he*), поэтому не don't, а *doesn't*."
         },
         {
          "t": "isn't",
          "why": "*isn't* — это «не» от is: He isn't sad — «Он не грустный». А «не любит» — *doesn't like*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And lemonade for your friends!"
       },
       {
        "who": 1,
        "t": "Oh, they ___ like lemonade. Juice, please!",
        "opts": [
         {
          "t": "don't",
          "ok": true,
          "why": "Друзей много (*they*) — *don't*."
         },
         {
          "t": "doesn't",
          "why": "Друзей много (*they*), поэтому не doesn't, а *don't*."
         }
        ]
       }
      ],
      "why": "Про одного (he, she, it) — *doesn't like*. С I, you, we, they — *don't like*. После don't и doesn't — просто *like*."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неправильное слово, а потом выбери, каким оно должно быть.",
   "hint": "Про одного (he, she, it) — *doesn't*. С I, you, we, they — *don't*.",
   "items": [
    {
     "s": "Lulu don't like milk.",
     "bad": 1,
     "fix": [
      "doesn't"
     ],
     "opts": [
      "doesn't",
      "isn't"
     ],
     "why": "Лулу одна (*she*) — *doesn't*: Lulu doesn't like milk.",
     "wrong": [
      {
       "a": [
        "isn't"
       ],
       "why": "*isn't* — это «не» от is: Lulu isn't sad — «Лулу не грустная». А «не любит» — *doesn't like*."
      }
     ],
     "retry": {
      "s": "Dad don't like chips.",
      "bad": 1,
      "fix": [
       "doesn't"
      ],
      "opts": [
       "doesn't",
       "isn't"
      ],
      "why": "Папа один (*he*) — *doesn't*: Dad doesn't like chips.",
      "wrong": [
       {
        "a": [
         "isn't"
        ],
        "why": "*isn't* — это «не» от is: Dad isn't sad — «Папа не грустный». А «не любит» — *doesn't like*."
       }
      ]
     }
    },
    {
     "s": "I doesn't like eggs.",
     "bad": 1,
     "fix": [
      "don't"
     ],
     "opts": [
      "don't",
      "not"
     ],
     "why": "С *I* — *don't*: I don't like eggs.",
     "wrong": [
      {
       "a": [
        "not"
       ],
       "why": "Одного not мало: «я не люблю» — *I don't like*."
      }
     ],
     "retry": {
      "s": "I doesn't like pizza.",
      "bad": 1,
      "fix": [
       "don't"
      ],
      "opts": [
       "don't",
       "not"
      ],
      "why": "С *I* — *don't*: I don't like pizza.",
      "wrong": [
       {
        "a": [
         "not"
        ],
        "why": "Одного not мало: «я не люблю» — *I don't like*."
       }
      ]
     }
    },
    {
     "s": "We doesn't like jelly.",
     "bad": 1,
     "fix": [
      "don't"
     ],
     "opts": [
      "don't",
      "aren't"
     ],
     "why": "*We* — мы, нас много: *don't*. We don't like jelly.",
     "wrong": [
      {
       "a": [
        "aren't"
       ],
       "why": "*aren't* — это «не» от are: We aren't sad — «Мы не грустные». А «не любим» — *don't like*."
      }
     ],
     "retry": {
      "s": "They doesn't like cheese.",
      "bad": 1,
      "fix": [
       "don't"
      ],
      "opts": [
       "don't",
       "aren't"
      ],
      "why": "*They* — они, их много: *don't*. They don't like cheese.",
      "wrong": [
       {
        "a": [
         "aren't"
        ],
        "why": "*aren't* — это «не» от are: They aren't sad — «Они не грустные». А «не любят» — *don't like*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что это значит?",
   "say": "Соедини английское предложение с переводом.",
   "hint": "*like* — любить, *don't like* и *doesn't like* — не любить. *likes* и *doesn't* — про одного: он, она.",
   "items": [
    {
     "pairs": [
      {
       "l": "I like eggs.",
       "r": "Я люблю яйца.",
       "why": "*I like* — я люблю."
      },
      {
       "l": "I don't like eggs.",
       "r": "Я не люблю яйца.",
       "why": "*I don't like* — я не люблю."
      },
      {
       "l": "He likes eggs.",
       "r": "Он любит яйца.",
       "why": "*He likes* — он любит."
      },
      {
       "l": "He doesn't like eggs.",
       "r": "Он не любит яйца.",
       "why": "*He doesn't like* — он не любит."
      },
      {
       "l": "They don't like eggs.",
       "r": "Они не любят яйца.",
       "why": "*They don't like* — они не любят."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "We like rice.",
        "r": "Мы любим рис.",
        "why": "*We like* — мы любим."
       },
       {
        "l": "We don't like rice.",
        "r": "Мы не любим рис.",
        "why": "*We don't like* — мы не любим."
       },
       {
        "l": "She likes rice.",
        "r": "Она любит рис.",
        "why": "*She likes* — она любит."
       },
       {
        "l": "She doesn't like rice.",
        "r": "Она не любит рис.",
        "why": "*She doesn't like* — она не любит."
       },
       {
        "l": "You don't like rice.",
        "r": "Ты не любишь рис.",
        "why": "*You don't like* — ты не любишь."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки в рассказе Ларри",
   "hint": "Проверь каждое don't и doesn't: про кого это сказано? А после doesn't — like или likes?",
   "items": [
    {
     "task": "Нажми на все слова, которые стоят неправильно.",
     "text": "I'm Larry. I don't like eggs. Lulu don't like milk. Chuckles doesn't likes cheese. Mum and Dad don't like chips.",
     "ok": [
      7,
      12
     ],
     "notes": {
      "3": "С *I* — *don't*. Здесь всё верно.",
      "7": "Лулу — она (*she*), нужно *doesn't*: Lulu doesn't like milk.",
      "11": "Чаклз — он, поэтому *doesn't*. Здесь всё верно.",
      "12": "После *doesn't* -s не нужна: Chuckles doesn't like cheese.",
      "17": "Мама и папа — их двое, поэтому *don't*. Здесь всё верно."
     },
     "why": "Про одного — *doesn't*, с I, you, we, they — *don't*. После don't и doesn't — просто *like*, без -s.",
     "retry": {
      "task": "Нажми на все слова, которые стоят неправильно.",
      "text": "This is my cat. It doesn't like jelly. I doesn't like rice. We don't like burgers. Lulu doesn't likes lemonade.",
      "ok": [
       9,
       18
      ],
      "notes": {
       "5": "Кошка — это *it*, поэтому *doesn't*. Здесь всё верно.",
       "9": "С *I* — *don't*: I don't like rice.",
       "13": "С *we* — *don't*. Здесь всё верно.",
       "18": "После *doesn't* -s не нужна: Lulu doesn't like lemonade."
      },
      "why": "Про одного — *doesn't*, с I, you, we, they — *don't*. После don't и doesn't — просто *like*, без -s."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее!",
   "hint": "Сначала — кто, потом — don't или doesn't, потом — like и что. После doesn't — просто *like*.",
   "items": [
    {
     "ru": "Лулу не любит сыр.",
     "words": [
      "Lulu",
      "doesn't",
      "like",
      "cheese"
     ],
     "extra": [
      "likes"
     ],
     "answer": "Lulu doesn't like cheese.",
     "why": "Лулу — она, поэтому *doesn't*. После doesn't — просто *like*: Lulu doesn't like cheese.",
     "wrong": [
      {
       "a": "doesn't Lulu like cheese",
       "why": "Так получился вопрос. А нужно просто сказать: Lulu doesn't like cheese."
      }
     ],
     "extraWhy": {
      "likes": "После *doesn't* -s не нужна: Lulu doesn't like cheese."
     },
     "retry": {
      "ru": "Чаклз не любит рис.",
      "words": [
       "Chuckles",
       "doesn't",
       "like",
       "rice"
      ],
      "extra": [
       "likes"
      ],
      "answer": "Chuckles doesn't like rice.",
      "why": "Чаклз — он, поэтому *doesn't*. После doesn't — просто *like*: Chuckles doesn't like rice.",
      "wrong": [
       {
        "a": "doesn't Chuckles like rice",
        "why": "Так получился вопрос. А нужно просто сказать: Chuckles doesn't like rice."
       }
      ],
      "extraWhy": {
       "likes": "После *doesn't* -s не нужна: Chuckles doesn't like rice."
      }
     }
    },
    {
     "ru": "Мы не любим яйца.",
     "words": [
      "We",
      "don't",
      "like",
      "eggs"
     ],
     "extra": [
      "doesn't"
     ],
     "answer": "We don't like eggs.",
     "why": "*We* — мы, нас много, поэтому *don't*: We don't like eggs.",
     "extraWhy": {
      "doesn't": "*doesn't* — про одного. С *we* — *don't*: We don't like eggs."
     },
     "retry": {
      "ru": "Они не любят молоко.",
      "words": [
       "They",
       "don't",
       "like",
       "milk"
      ],
      "extra": [
       "doesn't"
      ],
      "answer": "They don't like milk.",
      "why": "*They* — они, их много, поэтому *don't*: They don't like milk.",
      "extraWhy": {
       "doesn't": "*doesn't* — про одного. С *they* — *don't*: They don't like milk."
      }
     }
    },
    {
     "ru": "Ларри не любит картошку фри. (Скажи полностью — does not.)",
     "words": [
      "Larry",
      "does",
      "not",
      "like",
      "chips"
     ],
     "extra": [
      "likes"
     ],
     "answer": "Larry does not like chips.",
     "why": "*does not* — это полное doesn't. После него — просто *like*: Larry does not like chips.",
     "extraWhy": {
      "likes": "После *does not* -s не нужна: Larry does not like chips."
     },
     "retry": {
      "ru": "Я не люблю бургеры. (Скажи полностью — do not.)",
      "words": [
       "I",
       "do",
       "not",
       "like",
       "burgers"
      ],
      "extra": [
       "does"
      ],
      "answer": "I do not like burgers.",
      "why": "*do not* — это полное don't. С *I* — *do not*: I do not like burgers.",
      "extraWhy": {
       "does": "*does* — про одного (he, she). С *I* — *do not*: I do not like burgers."
      }
     }
    }
   ]
  }
 ]
};
