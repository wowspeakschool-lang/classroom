/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-present-continuous",
 "grade": 3,
 "group": "7-9",
 "module": "Module 7 · A day off!",
 "topic": "Present Continuous",
 "title": "Present Continuous: I'm playing now",
 "video": "7+/Favourite activities+Present Continuous.mp4",
 "memo": {
  "rule": "Рассказываем, что происходит *сейчас*: {b:am / is / are} + глагол с окончанием {o:-ing}.",
  "table": {
   "head": [
    "",
    "Полностью",
    "Коротко"
   ],
   "rows": [
    [
     "I",
     "I {b:am} play{o:ing}.\nЯ играю.",
     "I{b:'m} play{o:ing}."
    ],
    [
     "He / She / It",
     "She {b:is} read{o:ing}.\nОна читает.",
     "She{b:'s} read{o:ing}."
    ],
    [
     "We / You / They",
     "They {b:are} sing{o:ing}.\nОни поют.",
     "They{b:'re} sing{o:ing}."
    ]
   ]
  },
  "tables": [
   {
    "title": "Слова-подсказки «сейчас»",
    "head": [
     "Слово",
     "Пример"
    ],
    "rows": [
     [
      "{p:now}\nсейчас",
      "Lulu is sleep{o:ing} {p:now}.\nЛулу сейчас спит."
     ],
     [
      "{p:at the moment}\nв данный момент",
      "I'm read{o:ing} {p:at the moment}.\nЯ сейчас читаю."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Lulu reading a book.",
    "good": "Lulu is reading a book.",
    "why": "Без *is* нельзя: *is* reading."
   },
   {
    "bad": "I am play football.",
    "good": "I am playing football.",
    "why": "Нужно окончание *-ing*: play*ing*."
   },
   {
    "bad": "They is watching TV.",
    "good": "They are watching TV.",
    "why": "*They* — значит *are*."
   }
  ],
  "remember": "Нужны *оба* кусочка: {b:am / is / are} *и* глагол на {o:-ing}. Нет одного — ошибка!",
  "note": "По-русски «играю», «читает» — одно слово, а по-английски два: am playing, is reading.",
  "examples": [
   {
    "en": "I'm reading a book now.",
    "ru": "Я сейчас читаю книгу."
   },
   {
    "en": "Larry is playing football.",
    "ru": "Ларри играет в футбол."
   },
   {
    "en": "Grandma is drinking tea at the moment.",
    "ru": "Бабушка сейчас пьёт чай."
   },
   {
    "en": "We're flying a kite in the park.",
    "ru": "Мы запускаем воздушного змея в парке."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "am, is или are?",
   "say": "Какое слово нужно на месте «…»? Разложи карточки по столбикам.",
   "hint": "I — *am*. Один человек или зверь (he, she, it) — *is*. We, you, they и много — *are*.",
   "items": [
    {
     "cols": [
      "*am*",
      "*is*",
      "*are*"
     ],
     "why": "I — *am*; Lulu, Chuckles (он, она, оно) — *is*; we, you, they и «Ларри и Лулу» — *are*.",
     "cards": [
      {
       "t": "I … reading",
       "c": 0,
       "why": "С *I* всегда *am*: I am reading."
      },
      {
       "t": "Lulu … sleeping",
       "c": 1,
       "why": "Лулу одна (she) — *is*: Lulu is sleeping."
      },
      {
       "t": "Chuckles … eating",
       "c": 1,
       "why": "Чаклз один — *is*: Chuckles is eating."
      },
      {
       "t": "Larry and Lulu … playing",
       "c": 2,
       "why": "Ларри и Лулу — их двое (they) — *are*: Larry and Lulu are playing."
      },
      {
       "t": "we … singing",
       "c": 2,
       "why": "С *we* — *are*: we are singing."
      },
      {
       "t": "you … painting",
       "c": 2,
       "why": "С *you* — *are*: you are painting."
      }
     ],
     "retry": {
      "cols": [
       "*am*",
       "*is*",
       "*are*"
      ],
      "why": "I — *am*; Grandpa, Mum (он, она) — *is*; we, you, they и «дети» — *are*.",
      "cards": [
       {
        "t": "I … drinking juice",
        "c": 0,
        "why": "С *I* всегда *am*: I am drinking juice."
       },
       {
        "t": "Grandpa … reading",
        "c": 1,
        "why": "Дедушка один (he) — *is*: Grandpa is reading."
       },
       {
        "t": "Mum … cooking",
        "c": 1,
        "why": "Мама одна (she) — *is*: Mum is cooking."
       },
       {
        "t": "the children … jumping",
        "c": 2,
        "why": "*the children* — дети, их много (they) — *are*: the children are jumping."
       },
       {
        "t": "they … playing chess",
        "c": 2,
        "why": "С *they* — *are*: they are playing chess."
       },
       {
        "t": "you … listening to music",
        "c": 2,
        "why": "С *you* — *are*: you are listening to music."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В парке",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "I — *am*, один (he, she) — *is*, много — *are*. И не забудь *-ing* у глагола.",
   "items": [
    {
     "names": [
      "Lulu",
      "Larry"
     ],
     "scene": "Выходной. Лулу и Ларри в парке и рассказывают, кто что сейчас делает.",
     "lines": [
      {
       "who": 0,
       "t": "Look, Larry! Everyone is in the park today!"
      },
      {
       "who": 1,
       "t": "Yes! Grandpa ___ reading a book.",
       "opts": [
        {
         "t": "is",
         "ok": true,
         "why": "Дедушка один (he) — *is*: Grandpa is reading."
        },
        {
         "t": "are",
         "why": "*are* — когда много или с you, we, they. Дедушка один — *is*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And Mum and Dad ___ playing tennis.",
       "opts": [
        {
         "t": "are",
         "ok": true,
         "why": "Мама и папа — их двое (they) — *are*: Mum and Dad are playing."
        },
        {
         "t": "is",
         "why": "*is* — когда один. Мама и папа — двое, нужно *are*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Look at Chuckles! He ___ a tree!",
       "opts": [
        {
         "t": "is climbing",
         "ok": true,
         "why": "*is* + глагол с *-ing*: he is climbing."
        },
        {
         "t": "climbing",
         "why": "Не хватает *is*. Нужны оба кусочка: he *is* climbing."
        },
        {
         "t": "is climb",
         "why": "Не хватает окончания *-ing*: he is climb*ing*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And I ___ eating an ice cream. Yummy!",
       "opts": [
        {
         "t": "am",
         "ok": true,
         "why": "С *I* всегда *am*: I am eating."
        },
        {
         "t": "is",
         "why": "*is* — для he, she, it. С *I* нужно *am*: I am eating."
        },
        {
         "t": "are",
         "why": "*are* — для we, you, they. С *I* нужно *am*: I am eating."
        }
       ]
      }
     ],
     "why": "I — *am*, он/она/оно — *is*, мы/вы/они — *are*. И глагол всегда с *-ing*.",
     "retry": {
      "names": [
       "Lulu",
       "Nanny Shine"
      ],
      "scene": "Воскресенье. Лулу и Нэнни Шайн смотрят, кто чем занят дома.",
      "lines": [
       {
        "who": 0,
        "t": "Nanny Shine, look! Everyone is busy today."
       },
       {
        "who": 1,
        "t": "Yes! Larry ___ playing computer games.",
        "opts": [
         {
          "t": "is",
          "ok": true,
          "why": "Ларри один (he) — *is*: Larry is playing."
         },
         {
          "t": "are",
          "why": "*are* — когда много или с you, we, they. Ларри один — *is*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And Grandma and Grandpa ___ watching TV.",
        "opts": [
         {
          "t": "are",
          "ok": true,
          "why": "Бабушка и дедушка — их двое (they) — *are*."
         },
         {
          "t": "is",
          "why": "*is* — когда один. Бабушка и дедушка — двое, нужно *are*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And Chuckles ___ in the garden.",
        "opts": [
         {
          "t": "is sleeping",
          "ok": true,
          "why": "*is* + глагол с *-ing*: Chuckles is sleeping."
         },
         {
          "t": "sleeping",
          "why": "Не хватает *is*. Нужны оба кусочка: Chuckles *is* sleeping."
         },
         {
          "t": "is sleep",
          "why": "Не хватает окончания *-ing*: is sleep*ing*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And I ___ helping you, Nanny Shine!",
        "opts": [
         {
          "t": "am",
          "ok": true,
          "why": "С *I* всегда *am*: I am helping."
         },
         {
          "t": "is",
          "why": "*is* — для he, she, it. С *I* нужно *am*: I am helping."
         },
         {
          "t": "are",
          "why": "*are* — для we, you, they. С *I* нужно *am*: I am helping."
         }
        ]
       }
      ],
      "why": "I — *am*, он/она/оно — *is*, мы/вы/они — *are*. И глагол всегда с *-ing*."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три карточки составлены верно, одна — с ошибкой.",
   "hint": "Нужны оба кусочка: *am / is / are* и глагол на *-ing*.",
   "items": [
    {
     "q": "Какая карточка составлена НЕправильно?",
     "cards": [
      {
       "t": "I'm reading",
       "why": "I*'m* = I am + read*ing* — всё на месте."
      },
      {
       "t": "She's singing",
       "why": "She*'s* = she is + sing*ing* — всё на месте."
      },
      {
       "t": "They're playing",
       "why": "They*'re* = they are + play*ing* — всё на месте."
      },
      {
       "t": "He is sleep",
       "ok": true,
       "why": "Здесь нет окончания *-ing*. Правильно: He is sleep*ing*."
      }
     ],
     "why": "Нужны оба кусочка: *am / is / are* (или 'm, 's, 're) и глагол на *-ing*.",
     "retry": {
      "q": "Какая карточка составлена НЕправильно?",
      "cards": [
       {
        "t": "We're painting",
        "why": "We*'re* = we are + paint*ing* — всё на месте."
       },
       {
        "t": "Chuckles is eating",
        "why": "*is* + eat*ing* — всё на месте."
       },
       {
        "t": "You're drinking juice",
        "why": "You*'re* = you are + drink*ing* — всё на месте."
       },
       {
        "t": "I am jump",
        "ok": true,
        "why": "Здесь нет окончания *-ing*. Правильно: I am jump*ing*."
       }
      ],
      "why": "Нужны оба кусочка: *am / is / are* (или 'm, 's, 're) и глагол на *-ing*."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "Сначала кто, потом *am / is / are*, потом глагол на *-ing*.",
   "items": [
    {
     "ru": "Ларри сейчас играет в футбол.",
     "words": [
      "Larry",
      "is",
      "playing",
      "football",
      "now"
     ],
     "extra": [
      "play"
     ],
     "answer": "Larry is playing football now.",
     "alt": [
      "Now Larry is playing football."
     ],
     "why": "Ларри один — *is*, и глагол с *-ing*: is playing.",
     "extraWhy": {
      "play": "Сейчас — значит глагол с *-ing*: is *playing*, а не is play."
     },
     "wrong": [
      {
       "a": "is larry playing football now",
       "why": "Когда *is* стоит первым, получается вопрос. А нам надо рассказать: Larry *is* playing football now."
      }
     ],
     "retry": {
      "ru": "Мама сейчас пьёт чай.",
      "words": [
       "Mum",
       "is",
       "drinking",
       "tea",
       "now"
      ],
      "extra": [
       "drink"
      ],
      "answer": "Mum is drinking tea now.",
      "alt": [
       "Now Mum is drinking tea."
      ],
      "why": "Мама одна — *is*, и глагол с *-ing*: is drinking.",
      "extraWhy": {
       "drink": "Сейчас — значит глагол с *-ing*: is *drinking*, а не is drink."
      },
      "wrong": [
       {
        "a": "is mum drinking tea now",
        "why": "Когда *is* стоит первым, получается вопрос. А нам надо рассказать: Mum *is* drinking tea now."
       }
      ]
     }
    },
    {
     "ru": "Мы запускаем воздушного змея.",
     "words": [
      "we",
      "are",
      "flying",
      "a",
      "kite"
     ],
     "extra": [
      "is"
     ],
     "answer": "We are flying a kite.",
     "why": "С *we* — *are*: we are flying.",
     "extraWhy": {
      "is": "*is* — для he, she, it. С *we* нужно *are*."
     },
     "retry": {
      "ru": "Они поют песню.",
      "words": [
       "they",
       "are",
       "singing",
       "a",
       "song"
      ],
      "extra": [
       "is"
      ],
      "answer": "They are singing a song.",
      "why": "С *they* — *are*: they are singing.",
      "extraWhy": {
       "is": "*is* — для he, she, it. С *they* нужно *are*."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "say": "Правильно ли составлено предложение?",
   "hint": "Проверь оба кусочка: есть ли *am / is / are* и есть ли *-ing* у глагола.",
   "items": [
    {
     "rows": [
      {
       "s": "Lulu is singing now.",
       "ok": true,
       "why": "Лулу одна — *is* + sing*ing*. Предложение составлено верно.",
       "brief": "*is* + *-ing* — всё на месте."
      },
      {
       "s": "Grandma drinking tea.",
       "ok": false,
       "why": "Не хватает *is*: Grandma *is* drinking tea.",
       "brief": "Нужно *is*."
      },
      {
       "s": "I'm watching TV at the moment.",
       "ok": true,
       "why": "I*'m* = I am + watch*ing*. Предложение составлено верно.",
       "brief": "*'m* + *-ing* — всё на месте."
      },
      {
       "s": "We are play chess.",
       "ok": false,
       "why": "Не хватает *-ing*: we are play*ing* chess.",
       "brief": "Нужно *-ing*."
      },
      {
       "s": "Chuckles is eating a banana.",
       "ok": true,
       "why": "*is* + eat*ing*. Предложение составлено верно.",
       "brief": "*is* + *-ing* — всё на месте."
      }
     ],
     "why": "Нужны оба кусочка: *am / is / are* и глагол на *-ing*.",
     "retry": {
      "rows": [
       {
        "s": "Larry is reading now.",
        "ok": true,
        "why": "Ларри один — *is* + read*ing*. Предложение составлено верно.",
        "brief": "*is* + *-ing* — всё на месте."
       },
       {
        "s": "She is sing a song.",
        "ok": false,
        "why": "Не хватает *-ing*: she is sing*ing* a song.",
        "brief": "Нужно *-ing*."
       },
       {
        "s": "Mum and Dad are cooking.",
        "ok": true,
        "why": "Мама и папа — двое, *are* + cook*ing*. Предложение составлено верно.",
        "brief": "*are* + *-ing* — всё на месте."
       },
       {
        "s": "I listening to music.",
        "ok": false,
        "why": "Не хватает *am*: I *am* listening to music.",
        "brief": "Нужно *am*."
       },
       {
        "s": "We're playing in the garden.",
        "ok": true,
        "why": "We*'re* = we are + play*ing*. Предложение составлено верно.",
        "brief": "*'re* + *-ing* — всё на месте."
       }
      ],
      "why": "Нужны оба кусочка: *am / is / are* и глагол на *-ing*."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Проверь *am / is / are*: кто делает — один или много? И есть ли у глагола *-ing*?",
   "items": [
    {
     "task": "Нажми на все слова с ошибкой.",
     "text": "It's a sunny day. Lulu are reading a book. Larry is playing football. Mum and Dad is cooking. Chuckles is sleep in the garden.",
     "ok": [
      5,
      16,
      20
     ],
     "notes": {
      "5": "Лулу одна — нужно *is*: Lulu is reading.",
      "10": "Ларри один — *is* стоит правильно.",
      "11": "*playing* — с *-ing*, всё верно.",
      "16": "Мама и папа — их двое, нужно *are*: Mum and Dad are cooking.",
      "19": "Чаклз один — *is* стоит правильно. Ошибка в соседнем слове.",
      "20": "Не хватает *-ing*: Chuckles is sleep*ing*."
     },
     "why": "Один (Lulu, Chuckles) — *is*, двое и больше (Mum and Dad) — *are*. Глагол всегда с *-ing*.",
     "retry": {
      "task": "Нажми на все слова с ошибкой.",
      "text": "We're in the park. I am fly a kite. Grandpa is reading a book. The children is playing football.",
      "ok": [
       6,
       16
      ],
      "notes": {
       "6": "Не хватает *-ing*: I am fly*ing* a kite.",
       "10": "Дедушка один — *is* стоит правильно.",
       "16": "*the children* — дети, их много — нужно *are*: The children are playing."
      },
      "why": "Один (Grandpa) — *is*, много (the children) — *are*. Глагол всегда с *-ing*."
     }
    }
   ]
  }
 ]
};
