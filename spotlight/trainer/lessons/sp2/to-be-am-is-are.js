/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp2-to-be-am-is-are",
 "grade": 2,
 "group": "7-9",
 "module": "Starter Module · Hello! My Family!",
 "topic": "to be (Present)",
 "title": "To be: am, is, are",
 "video": "7+/To be am, is, are+school subjects.mp4",
 "memo": {
  "rule": "По-русски «Я Ларри», а по-английски нужно ещё слово: I *am* Larry. Какое — *am, is* или *are*, — смотри, *кто*.",
  "table": {
   "head": [
    "",
    "Полностью",
    "Коротко"
   ],
   "rows": [
    [
     "*I*\nя",
     "I {p:am} seven.\nМне семь лет.",
     "I{p:'m}"
    ],
    [
     "*he, she, it*\nодин: Lulu, Mum",
     "She {b:is} happy.\nОна весёлая.",
     "he{b:'s}\nshe{b:'s}\nit{b:'s}"
    ],
    [
     "*we, you, they*\nмного: Mum and Dad",
     "They {o:are} in the garden.\nОни в саду.",
     "we{o:'re}\nyou{o:'re}\nthey{o:'re}"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "He am sad.",
    "good": "He is sad.",
    "why": "*am* — только с *I*."
   },
   {
    "bad": "Lulu are my sister.",
    "good": "Lulu is my sister.",
    "why": "Лулу одна — *is*."
   },
   {
    "bad": "Mum and Dad is in the garden.",
    "good": "Mum and Dad are in the garden.",
    "why": "Их двое — *are*."
   }
  ],
  "remember": "{p:am} — только с *I*. Один — {b:is}. Двое и больше — {o:are}. С *you* — тоже {o:are}.",
  "note": "Коротко: от *am* остаётся *'m*, от *is* — *'s*, от *are* — *'re*.",
  "examples": [
   {
    "en": "I'm Larry. I'm seven.",
    "ru": "Я Ларри. Мне семь лет."
   },
   {
    "en": "She's in the kitchen.",
    "ru": "Она на кухне."
   },
   {
    "en": "It's a party!",
    "ru": "Это праздник!"
   },
   {
    "en": "They are in the garden.",
    "ru": "Они в саду."
   },
   {
    "en": "You're happy today!",
    "ru": "Ты сегодня весёлый!"
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Am, is или are? Разложи слова",
   "say": "Какое слово нужно после них: am, is или are?",
   "hint": "*am* — только с I. *is* — один человек или предмет. *are* — we, you, they и когда их двое и больше.",
   "items": [
    {
     "cols": [
      "*am*",
      "*is*",
      "*are*"
     ],
     "why": "I → am. He, she, it (один) → is. We, you, they → are.",
     "cards": [
      {
       "t": "I",
       "c": 0,
       "why": "С *I* — только *am*: I am."
      },
      {
       "t": "he",
       "c": 1,
       "why": "*he* — он один, значит *is*: he is."
      },
      {
       "t": "Lulu",
       "c": 1,
       "why": "Лулу одна, это *she*, значит *is*: Lulu is."
      },
      {
       "t": "it",
       "c": 1,
       "why": "*it* — один предмет, значит *is*: it is."
      },
      {
       "t": "you",
       "c": 2,
       "why": "С *you* всегда *are*: you are."
      },
      {
       "t": "we",
       "c": 2,
       "why": "*we* — это «мы», нас много: we are."
      },
      {
       "t": "Mum and Dad",
       "c": 2,
       "why": "Мама и папа — их двое, это *they*: Mum and Dad are."
      }
     ],
     "retry": {
      "cols": [
       "*am*",
       "*is*",
       "*are*"
      ],
      "why": "I → am. He, she, it (один) → is. We, you, they → are.",
      "cards": [
       {
        "t": "I",
        "c": 0,
        "why": "С *I* — только *am*: I am."
       },
       {
        "t": "she",
        "c": 1,
        "why": "*she* — она одна, значит *is*: she is."
       },
       {
        "t": "Chuckles",
        "c": 1,
        "why": "Чаклз один, это *he*, значит *is*: Chuckles is."
       },
       {
        "t": "Grandma",
        "c": 1,
        "why": "Бабушка одна, это *she*, значит *is*: Grandma is."
       },
       {
        "t": "they",
        "c": 2,
        "why": "*they* — это «они», их много: they are."
       },
       {
        "t": "you",
        "c": 2,
        "why": "С *you* всегда *are*: you are."
       },
       {
        "t": "Larry and Lulu",
        "c": 2,
        "why": "Ларри и Лулу — их двое, это *they*: Larry and Lulu are."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Праздник у Ларри",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Посмотри, кто стоит перед пропуском: I — *am*; he, she, it — *is*; we, you, they — *are*.",
   "items": [
    {
     "names": [
      "Nanny Shine",
      "Larry"
     ],
     "scene": "У Ларри день рождения. Нэнни Шайн пришла на праздник.",
     "lines": [
      {
       "who": 0,
       "t": "Happy birthday, Larry!"
      },
      {
       "who": 1,
       "t": "Thank you, Nanny Shine! I ___ seven today!",
       "opts": [
        {
         "t": "am",
         "ok": true,
         "why": "Перед пропуском *I* — значит *am*: I am seven."
        },
        {
         "t": "is",
         "why": "*is* — для he, she, it. А здесь *I* — нужно *am*."
        },
        {
         "t": "are",
         "why": "*are* — для we, you, they. С *I* говорим *am*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Where ___ Lulu?",
       "opts": [
        {
         "t": "is",
         "ok": true,
         "why": "Лулу одна — это *she*, поэтому *is*: Where is Lulu?"
        },
        {
         "t": "are",
         "why": "*are* — когда их много. Лулу одна — нужно *is*."
        },
        {
         "t": "am",
         "why": "*am* — только для *I*. Про Лулу говорим *is*."
        }
       ]
      },
      {
       "who": 1,
       "t": "She ___ in the kitchen with Mum.",
       "opts": [
        {
         "t": "is",
         "ok": true,
         "why": "*She* — значит *is*: She is in the kitchen."
        },
        {
         "t": "am",
         "why": "*am* — только для *I*. С *she* — *is*."
        },
        {
         "t": "are",
         "why": "*are* — для we, you, they. С *she* — *is*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And where are Grandma and Grandpa?"
      },
      {
       "who": 1,
       "t": "They ___ in the garden.",
       "opts": [
        {
         "t": "are",
         "ok": true,
         "why": "*They* — их много, поэтому *are*: They are in the garden."
        },
        {
         "t": "is",
         "why": "*is* — для одного. А *they* — их двое, нужно *are*."
        },
        {
         "t": "am",
         "why": "*am* — только для *I*. С *they* — *are*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Hooray! It's a party!"
      }
     ],
     "why": "I — *am*. He, she, it — *is*. We, you, they — *are*.",
     "retry": {
      "names": [
       "Lulu",
       "Grandpa"
      ],
      "scene": "Дедушка пришёл в гости. Лулу встречает его у двери.",
      "lines": [
       {
        "who": 1,
        "t": "Hello, Lulu!"
       },
       {
        "who": 0,
        "t": "Hello, Grandpa! I ___ happy today!",
        "opts": [
         {
          "t": "am",
          "ok": true,
          "why": "Перед пропуском *I* — значит *am*: I am happy."
         },
         {
          "t": "is",
          "why": "*is* — для he, she, it. А здесь *I* — нужно *am*."
         },
         {
          "t": "are",
          "why": "*are* — для we, you, they. С *I* говорим *am*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Where ___ Larry?",
        "opts": [
         {
          "t": "is",
          "ok": true,
          "why": "Ларри один — это *he*, поэтому *is*: Where is Larry?"
         },
         {
          "t": "are",
          "why": "*are* — когда их много. Ларри один — нужно *is*."
         },
         {
          "t": "am",
          "why": "*am* — только для *I*. Про Ларри говорим *is*."
         }
        ]
       },
       {
        "who": 0,
        "t": "He ___ in the bedroom.",
        "opts": [
         {
          "t": "is",
          "ok": true,
          "why": "*He* — значит *is*: He is in the bedroom."
         },
         {
          "t": "am",
          "why": "*am* — только для *I*. С *he* — *is*."
         },
         {
          "t": "are",
          "why": "*are* — для we, you, they. С *he* — *is*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And where are Mum and Dad?"
       },
       {
        "who": 0,
        "t": "They ___ in the living room.",
        "opts": [
         {
          "t": "are",
          "ok": true,
          "why": "*They* — их много, поэтому *are*: They are in the living room."
         },
         {
          "t": "is",
          "why": "*is* — для одного. А *they* — их двое, нужно *are*."
         },
         {
          "t": "am",
          "why": "*am* — только для *I*. С *they* — *are*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Oh, look! Chuckles is in the kitchen!"
       }
      ],
      "why": "I — *am*. He, she, it — *is*. We, you, they — *are*."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Скажи короче",
   "say": "Соедини полную форму с короткой.",
   "hint": "В короткой форме от *am* остаётся *'m*, от *is* — *'s*, от *are* — *'re*.",
   "items": [
    {
     "pairs": [
      {
       "l": "I am",
       "r": "I'm",
       "why": "am → *'m*: I am = I'm."
      },
      {
       "l": "he is",
       "r": "he's",
       "why": "is → *'s*: he is = he's."
      },
      {
       "l": "she is",
       "r": "she's",
       "why": "is → *'s*: she is = she's."
      },
      {
       "l": "it is",
       "r": "it's",
       "why": "is → *'s*: it is = it's."
      },
      {
       "l": "we are",
       "r": "we're",
       "why": "are → *'re*: we are = we're."
      },
      {
       "l": "they are",
       "r": "they're",
       "why": "are → *'re*: they are = they're."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I am seven.",
        "r": "I'm seven.",
        "why": "I am = *I'm*."
       },
       {
        "l": "She is sad.",
        "r": "She's sad.",
        "why": "She is = *She's*."
       },
       {
        "l": "It is a party.",
        "r": "It's a party.",
        "why": "It is = *It's*."
       },
       {
        "l": "You are happy.",
        "r": "You're happy.",
        "why": "You are = *You're*."
       },
       {
        "l": "They are in the garden.",
        "r": "They're in the garden.",
        "why": "They are = *They're*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Рассказ о семье",
   "hint": "Проверь каждое am, is, are: кто стоит перед ним? Один — *is*, много — *are*, I — *am*.",
   "items": [
    {
     "task": "Нажми на все *am, is, are*, которые стоят неправильно.",
     "text": "I am Lulu. Larry is my brother. He are in the bedroom. Mum and Dad is in the garden. Chuckles is in the kitchen.",
     "ok": [
      8,
      15
     ],
     "notes": {
      "1": "I — *am*, стоит правильно.",
      "4": "Larry — он один, *is* стоит правильно.",
      "8": "He — он один, нужно *is*: He is in the bedroom.",
      "15": "Mum and Dad — их двое, нужно *are*: Mum and Dad are in the garden.",
      "20": "Chuckles — он один, *is* стоит правильно."
     },
     "why": "I — *am*. Один (Larry, he, Chuckles) — *is*. Двое и больше (Mum and Dad) — *are*.",
     "retry": {
      "task": "Нажми на все *am, is, are*, которые стоят неправильно.",
      "text": "I am Larry. Lulu are my sister. She is happy. Grandma and Grandpa is in the living room. Chuckles is in the bath.",
      "ok": [
       4,
       13
      ],
      "notes": {
       "1": "I — *am*, стоит правильно.",
       "4": "Lulu — она одна, нужно *is*: Lulu is my sister.",
       "8": "She — она одна, *is* стоит правильно.",
       "13": "Grandma and Grandpa — их двое, нужно *are*: Grandma and Grandpa are in the living room.",
       "19": "Chuckles — он один, *is* стоит правильно."
      },
      "why": "I — *am*. Один (she, Lulu, Chuckles) — *is*. Двое и больше (Grandma and Grandpa) — *are*."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три предложения правильные, одно — нет.",
   "hint": "I — *am* (I'm). He, she, it — *is* ('s). We, you, they — *are* ('re).",
   "items": [
    {
     "q": "Какое предложение неправильное?",
     "cards": [
      {
       "t": "I'm happy.",
       "why": "I'm = I am. С *I* — *am*, всё верно."
      },
      {
       "t": "She's in the garden.",
       "why": "She's = she is. С *she* — *is*, всё верно."
      },
      {
       "t": "They're in the kitchen.",
       "why": "They're = they are. С *they* — *are*, всё верно."
      },
      {
       "t": "He am sad.",
       "ok": true,
       "why": "*am* — только для *I*. С *he* нужно *is*: He is sad (He's sad)."
      }
     ],
     "why": "I — *am*, he/she/it — *is*, we/you/they — *are*.",
     "retry": {
      "q": "Какое предложение неправильное?",
      "cards": [
       {
        "t": "You're happy.",
        "why": "You're = you are. С *you* — *are*, всё верно."
       },
       {
        "t": "It's a party.",
        "why": "It's = it is. С *it* — *is*, всё верно."
       },
       {
        "t": "We're in the garden.",
        "why": "We're = we are. С *we* — *are*, всё верно."
       },
       {
        "t": "Lulu are sad.",
        "ok": true,
        "why": "Лулу одна — это *she*, нужно *is*: Lulu is sad."
       }
      ],
      "why": "I — *am*, he/she/it — *is*, we/you/they — *are*."
     }
    },
    {
     "q": "Какое предложение неправильное?",
     "cards": [
      {
       "t": "Larry is in the bedroom.",
       "why": "Ларри один — *is*, всё верно."
      },
      {
       "t": "Mum and Dad are in the garden.",
       "why": "Мама и папа — их двое, *are*, всё верно."
      },
      {
       "t": "I am seven.",
       "why": "С *I* — *am*, всё верно."
      },
      {
       "t": "Chuckles are in the bath.",
       "ok": true,
       "why": "Чаклз один — это *he*, нужно *is*: Chuckles is in the bath."
      }
     ],
     "why": "Один — *is*, двое и больше — *are*, I — *am*.",
     "retry": {
      "q": "Какое предложение неправильное?",
      "cards": [
       {
        "t": "Grandma is in the kitchen.",
        "why": "Бабушка одна — *is*, всё верно."
       },
       {
        "t": "Larry and Lulu are happy.",
        "why": "Ларри и Лулу — их двое, *are*, всё верно."
       },
       {
        "t": "I am in the garden.",
        "why": "С *I* — *am*, всё верно."
       },
       {
        "t": "Grandpa am in the living room.",
        "ok": true,
        "why": "*am* — только для *I*. Дедушка один — нужно *is*: Grandpa is in the living room."
       }
      ],
      "why": "Один — *is*, двое и больше — *are*, I — *am*."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Сначала — кто (Lulu, I, they), потом *am, is* или *are*, потом всё остальное.",
   "items": [
    {
     "ru": "Лулу в саду.",
     "words": [
      "Lulu",
      "is",
      "in",
      "the",
      "garden"
     ],
     "extra": [
      "are"
     ],
     "answer": "Lulu is in the garden.",
     "why": "Лулу одна — *is*. Порядок: кто + is + где.",
     "extraWhy": {
      "are": "*are* — когда их много. Лулу одна — нужно *is*."
     },
     "retry": {
      "ru": "Папа на кухне.",
      "words": [
       "Dad",
       "is",
       "in",
       "the",
       "kitchen"
      ],
      "extra": [
       "am"
      ],
      "answer": "Dad is in the kitchen.",
      "why": "Папа один — *is*. Порядок: кто + is + где.",
      "extraWhy": {
       "am": "*am* — только для *I*. Про папу — *is*."
      }
     }
    },
    {
     "ru": "Они в спальне.",
     "words": [
      "They",
      "are",
      "in",
      "the",
      "bedroom"
     ],
     "extra": [
      "is"
     ],
     "answer": "They are in the bedroom.",
     "why": "*They* — их много, поэтому *are*.",
     "extraWhy": {
      "is": "*is* — для одного. С *they* — *are*."
     },
     "retry": {
      "ru": "Мы в саду.",
      "words": [
       "We",
       "are",
       "in",
       "the",
       "garden"
      ],
      "extra": [
       "am"
      ],
      "answer": "We are in the garden.",
      "why": "*We* — нас много, поэтому *are*.",
      "extraWhy": {
       "am": "*am* — только для *I*. С *we* — *are*."
      }
     }
    },
    {
     "ru": "Мне семь лет.",
     "words": [
      "I",
      "am",
      "seven"
     ],
     "extra": [
      "is"
     ],
     "answer": "I am seven.",
     "why": "Про возраст по-английски говорят «Я семь»: I am seven. С *I* — *am*.",
     "extraWhy": {
      "is": "*is* — для he, she, it. С *I* — *am*."
     },
     "retry": {
      "ru": "Это праздник.",
      "words": [
       "It",
       "is",
       "a",
       "party"
      ],
      "extra": [
       "are"
      ],
      "answer": "It is a party.",
      "why": "*It* — одно, поэтому *is*: It is a party.",
      "extraWhy": {
       "are": "*are* — когда их много. С *it* — *is*."
      }
     }
    }
   ]
  }
 ]
};
