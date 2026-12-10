/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-present-simple",
 "grade": 3,
 "group": "7-9",
 "module": "Module 3 · All the things I like!",
 "topic": "Present Simple",
 "title": "I like / he likes",
 "memo": {
  "rule": "*like* — «люблю, нравится». Про *одного* — он, она, оно (*he, she, it*) — говорим like{o:s}.",
  "table": {
   "head": [
    "",
    "Как сказать"
   ],
   "rows": [
    [
     "*I, you*\nя, ты",
     "I like jelly.\nЯ люблю желе."
    ],
    [
     "*we, they*\nмы, они",
     "We like jelly.\nМы любим желе."
    ],
    [
     "{b:he, she, it}\nон, она, оно",
     "She like{o:s} jelly.\nОна любит желе."
    ],
    [
     "{b:Lulu, Dad,}\n{b:my cat}\nкто-то один",
     "Dad like{o:s} jelly.\nПапа любит желе."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Lulu like chicken.",
    "good": "Lulu likes chicken.",
    "why": "Лулу — она (*she*), нужно *-s*."
   },
   {
    "bad": "I likes pizza.",
    "good": "I like pizza.",
    "why": "С *I* буква -s не нужна."
   },
   {
    "bad": "Larry and Lulu likes jelly.",
    "good": "Larry and Lulu like jelly.",
    "why": "Их двое (*they*) — -s не нужна."
   }
  ],
  "remember": "Про одного — он, она, оно (*he, she, it*) — like{o:s}. С I, you, we, they — просто *like*.",
  "note": "Так говорим о том, что бывает *всегда, обычно*: Ларри любит пиццу — и вчера, и сегодня, и завтра.",
  "examples": [
   {
    "en": "I like ice cream! Yummy!",
    "ru": "Я люблю мороженое! Вкусно!"
   },
   {
    "en": "Larry likes pizza.",
    "ru": "Ларри любит пиццу."
   },
   {
    "en": "My cat likes milk.",
    "ru": "Моя кошка любит молоко."
   },
   {
    "en": "We like lemonade.",
    "ru": "Мы любим лимонад."
   },
   {
    "en": "Larry and Lulu like jelly.",
    "ru": "Ларри и Лулу любят желе."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "like или likes?",
   "say": "Какое слово встанет вместо точек? Разложи карточки.",
   "hint": "Про одного — he, she, it, Lulu, my cat — *likes*. I, you, we, they — просто *like*.",
   "items": [
    {
     "cols": [
      "*like*",
      "*likes*"
     ],
     "why": "*likes* — когда говорим про одного: he, she, it, Lulu, Dad, my cat. *like* — с I, you, we, they и когда их двое или больше: Larry and Lulu.",
     "cards": [
      {
       "t": "I … chicken.",
       "c": 0,
       "why": "С *I* — просто *like*: I like chicken."
      },
      {
       "t": "Nanny Shine … lemonade.",
       "c": 1,
       "why": "Нэнни Шайн — она (*she*), поэтому *likes*: Nanny Shine likes lemonade."
      },
      {
       "t": "We … pizza.",
       "c": 0,
       "why": "*We* — мы, нас много. Просто *like*: We like pizza."
      },
      {
       "t": "My cat … milk.",
       "c": 1,
       "why": "Кошка одна — это *it*, поэтому *likes*: My cat likes milk."
      },
      {
       "t": "Larry and Lulu … jelly.",
       "c": 0,
       "why": "Ларри и Лулу — их двое (*they*), поэтому *like*: Larry and Lulu like jelly."
      },
      {
       "t": "Chuckles … bananas.",
       "c": 1,
       "why": "Чаклз — это *he* (он), поэтому *likes*: Chuckles likes bananas."
      },
      {
       "t": "You … chips.",
       "c": 0,
       "why": "С *you* — просто *like*: You like chips."
      }
     ],
     "retry": {
      "cols": [
       "*like*",
       "*likes*"
      ],
      "why": "*likes* — когда говорим про одного: he, she, it, Lulu, Dad, my cat. *like* — с I, you, we, they и когда их двое или больше: Larry and Lulu.",
      "cards": [
       {
        "t": "They … burgers.",
        "c": 0,
        "why": "*They* — они, их много. Просто *like*: They like burgers."
       },
       {
        "t": "Lulu … sandwiches.",
        "c": 1,
        "why": "Лулу — она (*she*), поэтому *likes*: Lulu likes sandwiches."
       },
       {
        "t": "I … apples.",
        "c": 0,
        "why": "С *I* — просто *like*: I like apples."
       },
       {
        "t": "My dog … cheese.",
        "c": 1,
        "why": "Собака одна — это *it*, поэтому *likes*: My dog likes cheese."
       },
       {
        "t": "Mum and Dad … rice.",
        "c": 0,
        "why": "Мама и папа — их двое (*they*), поэтому *like*: Mum and Dad like rice."
       },
       {
        "t": "Grandpa … fruit.",
        "c": 1,
        "why": "Дедушка — это *he* (он), поэтому *likes*: Grandpa likes fruit."
       },
       {
        "t": "You … juice.",
        "c": 0,
        "why": "С *you* — просто *like*: You like juice."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Пикник",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Про одного (he, she, it, Lulu, Chuckles) — *likes*. I, you, we, they и «мама и папа» — *like*.",
   "items": [
    {
     "names": [
      "Lulu",
      "Larry"
     ],
     "scene": "Лулу и Ларри собирают корзинку для пикника. Кто что любит?",
     "lines": [
      {
       "who": 0,
       "t": "Let's take some food for the picnic!"
      },
      {
       "who": 1,
       "t": "Great! I ___ sandwiches.",
       "opts": [
        {
         "t": "like",
         "ok": true,
         "why": "Про себя (*I*) — просто *like*."
        },
        {
         "t": "likes",
         "why": "Про себя (*I*), поэтому -s не нужна: просто *like*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Nanny Shine ___ apples.",
       "opts": [
        {
         "t": "likes",
         "ok": true,
         "why": "Нэнни Шайн — она (*she*) — *likes*, с -s."
        },
        {
         "t": "like",
         "why": "Нэнни Шайн — она (*she*), поэтому нужно *likes*, с -s."
        }
       ]
      },
      {
       "who": 1,
       "t": "And Chuckles ___ bananas!",
       "opts": [
        {
         "t": "likes",
         "ok": true,
         "why": "Чаклз — он (*he*) — *likes*, с -s."
        },
        {
         "t": "like",
         "why": "Чаклз — он (*he*), поэтому нужно *likes*, с -s."
        }
       ]
      },
      {
       "who": 0,
       "t": "Mum and Dad ___ chicken.",
       "opts": [
        {
         "t": "like",
         "ok": true,
         "why": "Мама и папа — их двое (*they*) — просто *like*."
        },
        {
         "t": "likes",
         "why": "Мама и папа — их двое (*they*), поэтому -s не нужна: просто *like*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And we ___ jelly! Yummy!",
       "opts": [
        {
         "t": "like",
         "ok": true,
         "why": "*We* — мы, нас много — просто *like*."
        },
        {
         "t": "likes",
         "why": "*We* — мы, нас много, поэтому -s не нужна: просто *like*."
        }
       ]
      }
     ],
     "why": "Про одного — he, she, it, Lulu, Chuckles — *likes*. С I, you, we, they и когда их двое (Mum and Dad) — просто *like*.",
     "retry": {
      "names": [
       "Mum",
       "Lulu"
      ],
      "scene": "Мама собирается в магазин и спрашивает Лулу, что купить.",
      "lines": [
       {
        "who": 0,
        "t": "Let's make a shopping list, Lulu!"
       },
       {
        "who": 1,
        "t": "OK, Mum! Larry ___ burgers.",
        "opts": [
         {
          "t": "likes",
          "ok": true,
          "why": "Ларри — он (*he*) — *likes*, с -s."
         },
         {
          "t": "like",
          "why": "Ларри — он (*he*), поэтому нужно *likes*, с -s."
         }
        ]
       },
       {
        "who": 0,
        "t": "And you ___ pizza!",
        "opts": [
         {
          "t": "like",
          "ok": true,
          "why": "С *you* (ты) — просто *like*."
         },
         {
          "t": "likes",
          "why": "С *you* (ты), поэтому -s не нужна: просто *like*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes! Grandma and Grandpa ___ fruit.",
        "opts": [
         {
          "t": "like",
          "ok": true,
          "why": "Бабушка и дедушка — их двое (*they*) — просто *like*."
         },
         {
          "t": "likes",
          "why": "Бабушка и дедушка — их двое (*they*), поэтому -s не нужна: просто *like*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And Chuckles ___ bananas!",
        "opts": [
         {
          "t": "likes",
          "ok": true,
          "why": "Чаклз — он (*he*) — *likes*, с -s."
         },
         {
          "t": "like",
          "why": "Чаклз — он (*he*), поэтому нужно *likes*, с -s."
         }
        ]
       },
       {
        "who": 1,
        "t": "My cat ___ milk!",
        "opts": [
         {
          "t": "likes",
          "ok": true,
          "why": "Кошка одна — это *it* — *likes*, с -s."
         },
         {
          "t": "like",
          "why": "Кошка одна — это *it*, поэтому нужно *likes*, с -s."
         }
        ]
       }
      ],
      "why": "Про одного — he, she, it, Larry, Chuckles, my cat — *likes*. С I, you, we, they и когда их двое (Grandma and Grandpa) — просто *like*."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Четыре карточки подходят, а одна — нет. Найди её!",
   "hint": "*likes* — только про одного: он, она, оно. Если их двое или больше — просто *like*.",
   "items": [
    {
     "q": "С кем НЕ скажешь *likes*?",
     "cards": [
      {
       "t": "Lulu",
       "why": "Подходит: Лулу — она (*she*), Lulu likes …"
      },
      {
       "t": "my dog",
       "why": "Подходит: собака одна — это *it*, My dog likes …"
      },
      {
       "t": "Larry and Lulu",
       "ok": true,
       "why": "Ларри и Лулу — их двое (*they*), поэтому без -s: Larry and Lulu like …"
      },
      {
       "t": "Dad",
       "why": "Подходит: папа — он (*he*), Dad likes …"
      },
      {
       "t": "Nanny Shine",
       "why": "Подходит: Нэнни Шайн — она (*she*), Nanny Shine likes …"
      }
     ],
     "why": "Про одного — *likes*. Про двоих и больше — просто *like*.",
     "retry": {
      "q": "С кем НЕ скажешь *likes*?",
      "cards": [
       {
        "t": "she",
        "why": "Подходит: *she* — она, She likes …"
       },
       {
        "t": "it",
        "why": "Подходит: *it* — оно (зверёк или предмет), It likes …"
       },
       {
        "t": "we",
        "ok": true,
        "why": "*We* — мы, нас много, поэтому без -s: We like …"
       },
       {
        "t": "Chuckles",
        "why": "Подходит: Чаклз — он (*he*), Chuckles likes …"
       },
       {
        "t": "Grandma",
        "why": "Подходит: бабушка — она (*she*), Grandma likes …"
       }
      ],
      "why": "Про одного — *likes*. Про двоих и больше — просто *like*."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки в письме",
   "hint": "Проверь каждое like и likes: про кого это сказано? Про одного — likes, с I и про двоих — like.",
   "items": [
    {
     "task": "Нажми на все слова *like* и *likes*, которые стоят неправильно.",
     "text": "Hi, I'm Lulu. I likes jelly. My brother Larry like pizza. Mum and Dad like chicken. Chuckles likes bananas.",
     "ok": [
      4,
      9
     ],
     "notes": {
      "4": "С *I* буква -s не нужна: I like jelly.",
      "9": "Ларри — он (*he*), нужно *likes*: My brother Larry likes pizza.",
      "14": "Мама и папа — их двое, поэтому *like*. Здесь всё верно.",
      "17": "Чаклз — он, поэтому *likes*. Здесь всё верно."
     },
     "why": "Про одного (he, she, it) — *likes*. С I и про двоих — просто *like*.",
     "retry": {
      "task": "Нажми на все слова *like* и *likes*, которые стоят неправильно.",
      "text": "I'm Larry. My sister Lulu likes ice cream. Mum and Dad likes rice. I like lemonade. My cat like milk.",
      "ok": [
       11,
       18
      ],
      "notes": {
       "5": "Лулу — она, поэтому *likes*. Здесь всё верно.",
       "11": "Мама и папа — их двое (*they*), -s не нужна: Mum and Dad like rice.",
       "14": "С *I* — просто *like*. Здесь всё верно.",
       "18": "Кошка одна — это *it*, нужно *likes*: My cat likes milk."
      },
      "why": "Про одного (he, she, it) — *likes*. С I и про двоих — просто *like*."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее!",
   "hint": "Сначала — кто, потом — like или likes, потом — что. Про одного — *likes*, с I, you, we, they и про двоих — *like*.",
   "items": [
    {
     "ru": "Лулу любит желе.",
     "words": [
      "Lulu",
      "likes",
      "jelly"
     ],
     "extra": [
      "like"
     ],
     "answer": "Lulu likes jelly.",
     "why": "Лулу — она (*she*), поэтому *likes*: Lulu likes jelly.",
     "wrong": [
      {
       "a": "jelly likes Lulu",
       "why": "Получилось «Желе любит Лулу». Сначала — кто любит: Lulu likes jelly."
      }
     ],
     "extraWhy": {
      "like": "Лулу одна — нужно *likes*, с -s."
     },
     "retry": {
      "ru": "Чаклз любит бананы.",
      "words": [
       "Chuckles",
       "likes",
       "bananas"
      ],
      "extra": [
       "like"
      ],
      "answer": "Chuckles likes bananas.",
      "why": "Чаклз — он (*he*), поэтому *likes*: Chuckles likes bananas.",
      "wrong": [
       {
        "a": "bananas likes Chuckles",
        "why": "Получилось «Бананы любят Чаклза». Сначала — кто любит: Chuckles likes bananas."
       }
      ],
      "extraWhy": {
       "like": "Чаклз один — нужно *likes*, с -s."
      }
     }
    },
    {
     "ru": "Мы любим пиццу.",
     "words": [
      "We",
      "like",
      "pizza"
     ],
     "extra": [
      "likes"
     ],
     "answer": "We like pizza.",
     "why": "*We* — мы, нас много, поэтому просто *like*: We like pizza.",
     "extraWhy": {
      "likes": "С *we* буква -s не нужна: We like pizza."
     },
     "retry": {
      "ru": "Они любят курицу.",
      "words": [
       "They",
       "like",
       "chicken"
      ],
      "extra": [
       "likes"
      ],
      "answer": "They like chicken.",
      "why": "*They* — они, их много, поэтому просто *like*: They like chicken.",
      "extraWhy": {
       "likes": "С *they* буква -s не нужна: They like chicken."
      }
     }
    },
    {
     "ru": "Ларри и Лулу любят мороженое.",
     "words": [
      "Larry",
      "and",
      "Lulu",
      "like",
      "ice",
      "cream"
     ],
     "extra": [
      "likes"
     ],
     "answer": "Larry and Lulu like ice cream.",
     "why": "Ларри и Лулу — их двое (*they*), поэтому *like*: Larry and Lulu like ice cream.",
     "alt": [
      "Lulu and Larry like ice cream."
     ],
     "extraWhy": {
      "likes": "Их двое — -s не нужна: Larry and Lulu like ice cream."
     },
     "retry": {
      "ru": "Мама и папа любят рис.",
      "words": [
       "Mum",
       "and",
       "Dad",
       "like",
       "rice"
      ],
      "extra": [
       "likes"
      ],
      "answer": "Mum and Dad like rice.",
      "why": "Мама и папа — их двое (*they*), поэтому *like*: Mum and Dad like rice.",
      "alt": [
       "Dad and Mum like rice."
      ],
      "extraWhy": {
       "likes": "Их двое — -s не нужна: Mum and Dad like rice."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "Про одного (he, she, it) — *likes*. I, you, we, they и про двоих — просто *like*.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "Nanny Shine likes lemonade.",
       "ok": true,
       "why": "Нэнни Шайн — она, поэтому *likes*. Всё верно.",
       "brief": "Она — *likes*."
      },
      {
       "s": "I likes burgers.",
       "ok": false,
       "why": "С *I* буква -s не нужна: I like burgers.",
       "brief": "С I — просто *like*."
      },
      {
       "s": "Larry and Lulu like pizza.",
       "ok": true,
       "why": "Ларри и Лулу — их двое, поэтому *like*. Всё верно.",
       "brief": "Двое — *like*."
      },
      {
       "s": "My cat like milk.",
       "ok": false,
       "why": "Кошка одна — это *it*, нужно *likes*: My cat likes milk.",
       "brief": "Оно (it) — *likes*."
      },
      {
       "s": "We like ice cream.",
       "ok": true,
       "why": "*We* — мы, поэтому просто *like*. Всё верно.",
       "brief": "С we — *like*."
      },
      {
       "s": "Chuckles like bananas.",
       "ok": false,
       "why": "Чаклз — он (*he*), нужно *likes*: Chuckles likes bananas.",
       "brief": "Он — *likes*."
      }
     ],
     "why": "Про одного — he, she, it — *likes*. С I, you, we, they и про двоих — просто *like*.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "Mum likes fruit.",
        "ok": true,
        "why": "Мама — она, поэтому *likes*. Всё верно.",
        "brief": "Она — *likes*."
       },
       {
        "s": "They likes chips.",
        "ok": false,
        "why": "*They* — они, -s не нужна: They like chips.",
        "brief": "С they — просто *like*."
       },
       {
        "s": "You like sandwiches.",
        "ok": true,
        "why": "С *you* — просто *like*. Всё верно.",
        "brief": "С you — *like*."
       },
       {
        "s": "Lulu like chicken.",
        "ok": false,
        "why": "Лулу — она (*she*), нужно *likes*: Lulu likes chicken.",
        "brief": "Она — *likes*."
       },
       {
        "s": "Grandpa likes juice.",
        "ok": true,
        "why": "Дедушка — он, поэтому *likes*. Всё верно.",
        "brief": "Он — *likes*."
       },
       {
        "s": "We likes jelly.",
        "ok": false,
        "why": "*We* — мы, -s не нужна: We like jelly.",
        "brief": "С we — просто *like*."
       }
      ],
      "why": "Про одного — he, she, it — *likes*. С I, you, we, they и про двоих — просто *like*."
     }
    }
   ]
  }
 ]
};
