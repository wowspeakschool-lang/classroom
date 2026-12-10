/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-present-continuous",
 "grade": 4,
 "group": "7-9",
 "module": "Module 1 · Family and friends",
 "topic": "Present Continuous",
 "title": "Present Continuous: I'm reading now",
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
     "I {b:am} read{o:ing}.\nЯ читаю.",
     "I{b:'m} read{o:ing}."
    ],
    [
     "He / She / It",
     "She {b:is} cook{o:ing}.\nОна готовит.",
     "She{b:'s} cook{o:ing}."
    ],
    [
     "We / You / They",
     "We {b:are} play{o:ing}.\nМы играем.",
     "We{b:'re} play{o:ing}."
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
      "Grandpa is sleep{o:ing} {p:now}.\nДедушка сейчас спит."
     ],
     [
      "{p:at the moment}\nв данный момент",
      "Mum and Dad are cook{o:ing} {p:at the moment}.\nМама и папа сейчас готовят."
     ],
     [
      "{p:Look!}\nСмотри!",
      "{p:Look!} The cat is eat{o:ing}.\nСмотри! Кошка ест."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Grandpa reading a book.",
    "good": "Grandpa is reading a book.",
    "why": "Без *is* нельзя: *is* reading."
   },
   {
    "bad": "I'm read a book.",
    "good": "I'm reading a book.",
    "why": "Нужно окончание *-ing*: read*ing*."
   },
   {
    "bad": "Mum and Dad is cooking.",
    "good": "Mum and Dad are cooking.",
    "why": "Мама и папа — двое (they) → *are*."
   }
  ],
  "remember": "Нужны *оба* кусочка: {b:am / is / are} *и* глагол на {o:-ing}. Нет одного — ошибка!",
  "note": "По-русски «читаю» — одно слово, а по-английски два: am reading.",
  "examples": [
   {
    "en": "I'm reading a book now.",
    "ru": "Я сейчас читаю книгу."
   },
   {
    "en": "My uncle is painting a picture.",
    "ru": "Мой дядя рисует картину."
   },
   {
    "en": "Grandma is drinking tea at the moment.",
    "ru": "Бабушка сейчас пьёт чай."
   },
   {
    "en": "Look! My cousins are playing football.",
    "ru": "Смотри! Мои двоюродные братья играют в футбол."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Полностью и коротко",
   "say": "Соедини полную форму с короткой.",
   "hint": "Коротко: am → *'m*, is → *'s*, are → *'re*.",
   "items": [
    {
     "pairs": [
      {
       "l": "I am playing",
       "r": "I'm playing",
       "why": "*I am* = *I'm*."
      },
      {
       "l": "He is playing",
       "r": "He's playing",
       "why": "*He is* = *He's*."
      },
      {
       "l": "She is playing",
       "r": "She's playing",
       "why": "*She is* = *She's*."
      },
      {
       "l": "We are playing",
       "r": "We're playing",
       "why": "*We are* = *We're*."
      },
      {
       "l": "They are playing",
       "r": "They're playing",
       "why": "*They are* = *They're*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I am sleeping",
        "r": "I'm sleeping",
        "why": "*I am* = *I'm*."
       },
       {
        "l": "It is sleeping",
        "r": "It's sleeping",
        "why": "*It is* = *It's*."
       },
       {
        "l": "You are sleeping",
        "r": "You're sleeping",
        "why": "*You are* = *You're*."
       },
       {
        "l": "She is sleeping",
        "r": "She's sleeping",
        "why": "*She is* = *She's*."
       },
       {
        "l": "They are sleeping",
        "r": "They're sleeping",
        "why": "*They are* = *They're*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Звонок бабушке",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "С *I* — *am*, с he, she, it — *is*, с they — *are*. И не забудь глагол с *-ing*.",
   "items": [
    {
     "names": [
      "Lulu",
      "Grandma"
     ],
     "scene": "Лулу звонит бабушке. Бабушка рассказывает, кто что сейчас делает у неё дома.",
     "lines": [
      {
       "who": 0,
       "t": "Hello, Grandma! It's Lulu!"
      },
      {
       "who": 1,
       "t": "Hello, Lulu! I ___ cooking dinner.",
       "opts": [
        {
         "t": "am",
         "ok": true,
         "why": "С *I* всегда *am*: I am cooking."
        },
        {
         "t": "is",
         "why": "*is* — для he, she, it. С *I* — только *am*: I am cooking."
        }
       ]
      },
      {
       "who": 0,
       "t": "And Grandpa?"
      },
      {
       "who": 1,
       "t": "He ___ in the garden.",
       "opts": [
        {
         "t": "is reading",
         "ok": true,
         "why": "Дедушка один (he) — *is* и глагол с *-ing*: he is reading."
        },
        {
         "t": "reading",
         "why": "Не хватает *is*: he *is* reading."
        },
        {
         "t": "is read",
         "why": "Нужен глагол с *-ing*: he is read*ing*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Where are my cousins?"
      },
      {
       "who": 1,
       "t": "They ___ football in the park at the moment.",
       "opts": [
        {
         "t": "are playing",
         "ok": true,
         "why": "They — *are* и глагол с *-ing*: they are playing."
        },
        {
         "t": "is playing",
         "why": "*is* — когда один. *They* — это много, нужно *are*: they are playing."
        },
        {
         "t": "are play",
         "why": "Нужен глагол с *-ing*: they are play*ing*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And the dog?"
      },
      {
       "who": 1,
       "t": "Shh! The dog ___ now.",
       "opts": [
        {
         "t": "is sleeping",
         "ok": true,
         "why": "Собака одна (it) — *is* и глагол с *-ing*: the dog is sleeping."
        },
        {
         "t": "are sleeping",
         "why": "*are* — когда много. Собака одна (it) — *is* sleeping."
        },
        {
         "t": "sleeping",
         "why": "Не хватает *is*: the dog *is* sleeping."
        }
       ]
      }
     ],
     "why": "С *I* — *am*. Один (he, she, it) — *is*. *You*, *we*, *they* и двое или больше — *are*. И всегда глагол с *-ing*.",
     "retry": {
      "names": [
       "Dad",
       "Larry"
      ],
      "scene": "Папа звонит домой. Трубку берёт Ларри и рассказывает, кто что сейчас делает.",
      "lines": [
       {
        "who": 0,
        "t": "Hi, Larry! It's Dad."
       },
       {
        "who": 1,
        "t": "Hi, Dad! I ___ doing my homework.",
        "opts": [
         {
          "t": "am",
          "ok": true,
          "why": "С *I* всегда *am*: I am doing."
         },
         {
          "t": "are",
          "why": "*are* — для you, we, they. С *I* — только *am*: I am doing."
         }
        ]
       },
       {
        "who": 0,
        "t": "And Mum?"
       },
       {
        "who": 1,
        "t": "She ___ dinner.",
        "opts": [
         {
          "t": "is cooking",
          "ok": true,
          "why": "Мама одна (she) — *is* и глагол с *-ing*: she is cooking."
         },
         {
          "t": "cooking",
          "why": "Не хватает *is*: she *is* cooking."
         },
         {
          "t": "is cook",
          "why": "Нужен глагол с *-ing*: she is cook*ing*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Where is Lulu?"
       },
       {
        "who": 1,
        "t": "Lulu and her friend ___ a picture in her room.",
        "opts": [
         {
          "t": "are painting",
          "ok": true,
          "why": "Лулу и подруга — двое (they) — *are* painting."
         },
         {
          "t": "is painting",
          "why": "*is* — когда один. Лулу и подруга — двое, нужно *are*: are painting."
         },
         {
          "t": "are paint",
          "why": "Нужен глагол с *-ing*: are paint*ing*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And the cat?"
       },
       {
        "who": 1,
        "t": "The cat ___ milk now.",
        "opts": [
         {
          "t": "is drinking",
          "ok": true,
          "why": "Кошка одна (it) — *is* и глагол с *-ing*: the cat is drinking."
         },
         {
          "t": "are drinking",
          "why": "*are* — когда много. Кошка одна (it) — *is* drinking."
         },
         {
          "t": "drinking",
          "why": "Не хватает *is*: the cat *is* drinking."
         }
        ]
       }
      ],
      "why": "С *I* — *am*. Один (he, she, it) — *is*. *You*, *we*, *they* и двое или больше — *are*. И всегда глагол с *-ing*."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "is или are?",
   "say": "Разложи карточки по столбикам.",
   "hint": "Один человек или зверь — *is*. Двое и больше, а ещё *you* — *are*.",
   "items": [
    {
     "cols": [
      "*is* …",
      "*are* …"
     ],
     "why": "Один (he, she, it) — *is*. Двое или больше, а ещё *you*, *we*, *they* — *are*.",
     "cards": [
      {
       "t": "my uncle … reading",
       "c": 0,
       "why": "Дядя один (he) → my uncle *is* reading."
      },
      {
       "t": "my cousins … singing",
       "c": 1,
       "why": "*cousins* — двоюродных братьев несколько (they) → my cousins *are* singing."
      },
      {
       "t": "Grandma and Grandpa … talking",
       "c": 1,
       "why": "Бабушка и дедушка — двое (they) → *are* talking."
      },
      {
       "t": "the cat … sleeping",
       "c": 0,
       "why": "Кошка одна (it) → the cat *is* sleeping."
      },
      {
       "t": "my aunt … cooking",
       "c": 0,
       "why": "Тётя одна (she) → my aunt *is* cooking."
      },
      {
       "t": "you … listening",
       "c": 1,
       "why": "С *you* всегда *are*: you are listening."
      }
     ],
     "retry": {
      "cols": [
       "*is* …",
       "*are* …"
      ],
      "why": "Один (he, she, it) — *is*. Двое или больше, а ещё *you*, *we*, *they* — *are*.",
      "cards": [
       {
        "t": "my brother … drawing",
        "c": 0,
        "why": "Брат один (he) → my brother *is* drawing."
       },
       {
        "t": "Mum and Dad … cooking",
        "c": 1,
        "why": "Мама и папа — двое (they) → *are* cooking."
       },
       {
        "t": "the dog … eating",
        "c": 0,
        "why": "Собака одна (it) → the dog *is* eating."
       },
       {
        "t": "we … playing",
        "c": 1,
        "why": "С *we* всегда *are*: we are playing."
       },
       {
        "t": "my sister … singing",
        "c": 0,
        "why": "Сестра одна (she) → my sister *is* singing."
       },
       {
        "t": "the children … watching TV",
        "c": 1,
        "why": "*children* — дети, их много (they) → *are* watching TV."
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
   "hint": "Сначала — кто, потом *am / is / are*, потом глагол с *-ing*.",
   "items": [
    {
     "ru": "Мой дядя сейчас читает книгу.",
     "words": [
      "my",
      "uncle",
      "is",
      "reading",
      "a",
      "book",
      "now"
     ],
     "extra": [
      "read"
     ],
     "answer": "My uncle is reading a book now.",
     "alt": [
      "Now my uncle is reading a book.",
      "My uncle is now reading a book."
     ],
     "why": "Дядя один — *is*, и глагол с *-ing*: is reading.",
     "extraWhy": {
      "read": "Сейчас — значит нужен глагол с *-ing*: read*ing*, а не read."
     },
     "wrong": [
      {
       "a": "is my uncle reading a book now",
       "why": "Когда *is* стоит первым, получается вопрос. А нам надо рассказать: My uncle *is* reading a book now."
      }
     ],
     "retry": {
      "ru": "Мама и папа сейчас пьют чай.",
      "words": [
       "Mum",
       "and",
       "Dad",
       "are",
       "drinking",
       "tea",
       "now"
      ],
      "extra": [
       "drink"
      ],
      "answer": "Mum and Dad are drinking tea now.",
      "alt": [
       "Now Mum and Dad are drinking tea.",
       "Mum and Dad are now drinking tea."
      ],
      "why": "Мама и папа — двое (they) — *are*, и глагол с *-ing*: are drinking.",
      "extraWhy": {
       "drink": "Сейчас — значит нужен глагол с *-ing*: drink*ing*, а не drink."
      },
      "wrong": [
       {
        "a": "are mum and dad drinking tea now",
        "why": "Когда *are* стоит первым, получается вопрос. А нам надо рассказать: Mum and Dad *are* drinking tea now."
       }
      ]
     }
    },
    {
     "ru": "Я сейчас рисую картину.",
     "words": [
      "I",
      "am",
      "painting",
      "a",
      "picture",
      "at",
      "the",
      "moment"
     ],
     "extra": [
      "is"
     ],
     "answer": "I am painting a picture at the moment.",
     "alt": [
      "At the moment I am painting a picture."
     ],
     "why": "С *I* — *am*, и глагол с *-ing*: I am painting.",
     "extraWhy": {
      "is": "*is* — для he, she, it. С *I* — только *am*: I am painting."
     },
     "retry": {
      "ru": "Мои двоюродные братья сейчас играют в футбол.",
      "words": [
       "my",
       "cousins",
       "are",
       "playing",
       "football",
       "at",
       "the",
       "moment"
      ],
      "extra": [
       "is"
      ],
      "answer": "My cousins are playing football at the moment.",
      "alt": [
       "At the moment my cousins are playing football."
      ],
      "why": "*cousins* — их несколько (they) — *are*, и глагол с *-ing*: are playing.",
      "extraWhy": {
       "is": "*is* — когда один. Братьев несколько (they) — *are*: are playing."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три карточки подходят, одна — нет.",
   "hint": "Нужны оба кусочка: *is / are* и глагол с *-ing*.",
   "items": [
    {
     "q": "Что НЕ подходит? *Look! Grandpa …*",
     "cards": [
      {
       "t": "is reading",
       "why": "Look! Grandpa *is* read*ing*. — всё на месте."
      },
      {
       "t": "is sleeping",
       "why": "Look! Grandpa *is* sleep*ing*. — всё на месте."
      },
      {
       "t": "reading a book",
       "ok": true,
       "why": "Не хватает *is*: Grandpa *is* reading a book."
      },
      {
       "t": "is drinking tea",
       "why": "Look! Grandpa *is* drink*ing* tea. — всё на месте."
      }
     ],
     "why": "Дедушка один — нужно *is* + глагол с *-ing*: is reading, is sleeping, is drinking.",
     "retry": {
      "q": "Что НЕ подходит? *Listen! My cousins …*",
      "cards": [
       {
        "t": "are singing",
        "why": "My cousins *are* sing*ing*. — всё на месте."
       },
       {
        "t": "is singing",
        "ok": true,
        "why": "*is* — когда один. Братьев несколько (they) — *are* singing."
       },
       {
        "t": "are laughing",
        "why": "My cousins *are* laugh*ing*. — всё на месте."
       },
       {
        "t": "are playing the piano",
        "why": "My cousins *are* play*ing* the piano. — всё на месте."
       }
      ],
      "why": "*cousins* — их несколько (they) — нужно *are* + глагол с *-ing*."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Проверь два кусочка: подходит ли *am / is / are* и есть ли у глагола *-ing*.",
   "items": [
    {
     "task": "Нажми на все слова с ошибкой.",
     "text": "It's Sunday. Grandma is cook in the kitchen. Grandpa and Larry is playing a game. Lulu is reading a book and I are watching TV.",
     "ok": [
      4,
      11,
      22
     ],
     "notes": {
      "3": "Бабушка одна — *is* стоит правильно.",
      "4": "Нужен глагол с *-ing*: Grandma is cook*ing*.",
      "11": "Дедушка и Ларри — двое (they) → *are*: are playing.",
      "12": "play*ing* — всё верно. Ошибка рядом, в *is*.",
      "16": "Лулу одна — *is* стоит правильно.",
      "22": "С *I* — только *am*: I am watching TV."
     },
     "why": "С *I* — *am*, один — *is*, двое и больше — *are*. И глагол всегда с *-ing*.",
     "retry": {
      "task": "Нажми на все слова с ошибкой.",
      "text": "Look at my family! Dad is washing the car. Mum are helping him. My cousins is playing in the garden. The dog is play with a ball.",
      "ok": [
       10,
       15,
       23
      ],
      "notes": {
       "5": "Папа один — *is* стоит правильно.",
       "10": "Мама одна (she) → *is*: Mum is helping him.",
       "15": "*cousins* — их несколько (they) → *are*: are playing.",
       "16": "play*ing* — всё верно. Ошибка рядом, в *is*.",
       "22": "Собака одна — *is* стоит правильно.",
       "23": "Нужен глагол с *-ing*: the dog is play*ing*."
      },
      "why": "Один — *is*, двое и больше — *are*. И глагол всегда с *-ing*."
     }
    }
   ]
  }
 ]
};
