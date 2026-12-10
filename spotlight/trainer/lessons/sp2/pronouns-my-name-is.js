/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp2-pronouns-my-name-is",
 "grade": 2,
 "group": "7-9",
 "module": "Starter Module · Hello! My Family!",
 "topic": "to be (Present)",
 "title": "I, you, he, she… и My name is …",
 "memo": {
  "rule": "Чтобы не повторять имя, говорим короткое слово: *Larry* is in the garden. → *He* is in the garden.",
  "table": {
   "head": [
    "",
    "Слово",
    "Пример"
   ],
   "rows": [
    [
     "я",
     "{p:I}",
     "{p:I}'m Lulu.\nЯ Лулу."
    ],
    [
     "ты",
     "*you*",
     "You're my friend.\nТы мой друг."
    ],
    [
     "он",
     "{b:he}",
     "{b:He}'s in the garden.\nОн в саду."
    ],
    [
     "она",
     "{b:she}",
     "{b:She}'s in the kitchen.\nОна на кухне."
    ],
    [
     "это, оно\n(предмет)",
     "{b:it}",
     "{b:It}'s a ball.\nЭто мяч."
    ],
    [
     "мы",
     "{o:we}",
     "{o:We}'re happy.\nМы весёлые."
    ],
    [
     "они",
     "{o:they}",
     "{o:They}'re in the bedroom.\nОни в спальне."
    ]
   ]
  },
  "tables": [
   {
    "title": "Знакомимся",
    "head": [
     "",
     "Как сказать"
    ],
    "rows": [
     [
      "Спросить",
      "What's your name?\nКак тебя зовут?"
     ],
     [
      "Ответить",
      "My name *is* Lulu.\nМеня зовут Лулу."
     ],
     [
      "или",
      "*I'm* Lulu.\nЯ Лулу."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I Larry.",
    "good": "I'm Larry.",
    "why": "Нужно *I'm* — это I am."
   },
   {
    "bad": "This is Larry. She's my brother.",
    "good": "This is Larry. He's my brother.",
    "why": "Ларри — мальчик, *he*."
   },
   {
    "bad": "i'm Anna.",
    "good": "I'm Anna.",
    "why": "*I* пишем всегда с большой буквы."
   }
  ],
  "remember": "Мальчик, папа, Чаклз — {b:he}. Девочка, мама, бабушка — {b:she}. Двое и больше — {o:they}.",
  "note": "Не теряй *is*: My name *is* Anna (не My name Anna).",
  "examples": [
   {
    "en": "Hello, I'm Nanny Shine.",
    "ru": "Привет, я Нэнни Шайн."
   },
   {
    "en": "What's your name? — My name is Anna.",
    "ru": "Как тебя зовут? — Меня зовут Аня."
   },
   {
    "en": "This is Larry. He's my brother.",
    "ru": "Это Ларри. Он мой брат."
   },
   {
    "en": "Mum and Dad are in the garden. They're happy.",
    "ru": "Мама и папа в саду. Они весёлые."
   },
   {
    "en": "How are you? — Fine, thanks!",
    "ru": "Как дела? — Хорошо, спасибо!"
   }
  ]
 },
 "exercises": [
  {
   "type": "odd",
   "title": "Кто лишний?",
   "say": "Про троих можно сказать это слово, а про одного — нет.",
   "hint": "*he* — он (мальчик, мужчина), *she* — она (девочка, женщина), *they* — они (двое и больше).",
   "items": [
    {
     "q": "Кого нельзя назвать *she*?",
     "cards": [
      {
       "t": "Lulu",
       "why": "Лулу — девочка, она: *she*."
      },
      {
       "t": "Mum",
       "why": "Мама — она: *she*."
      },
      {
       "t": "Grandma",
       "why": "Бабушка — она: *she*."
      },
      {
       "t": "Dad",
       "ok": true,
       "why": "Папа — он, значит *he*, а не she."
      }
     ],
     "why": "Она — *she*: Lulu, Mum, Grandma. Он — *he*: Dad.",
     "retry": {
      "q": "Кого нельзя назвать *she*?",
      "cards": [
       {
        "t": "Nanny Shine",
        "why": "Нэнни Шайн — она: *she*."
       },
       {
        "t": "Lulu",
        "why": "Лулу — девочка, она: *she*."
       },
       {
        "t": "Mum",
        "why": "Мама — она: *she*."
       },
       {
        "t": "Larry",
        "ok": true,
        "why": "Ларри — мальчик, он: *he*, а не she."
       }
      ],
      "why": "Она — *she*: Nanny Shine, Lulu, Mum. Он — *he*: Larry."
     }
    },
    {
     "q": "Кого нельзя назвать *he*?",
     "cards": [
      {
       "t": "Larry",
       "why": "Ларри — мальчик, он: *he*."
      },
      {
       "t": "Grandpa",
       "why": "Дедушка — он: *he*."
      },
      {
       "t": "Chuckles",
       "why": "Чаклз — он: *he*."
      },
      {
       "t": "Lulu",
       "ok": true,
       "why": "Лулу — девочка, она: *she*, а не he."
      }
     ],
     "why": "Он — *he*: Larry, Grandpa, Chuckles. Она — *she*: Lulu.",
     "retry": {
      "q": "Кого нельзя назвать *he*?",
      "cards": [
       {
        "t": "Dad",
        "why": "Папа — он: *he*."
       },
       {
        "t": "Larry",
        "why": "Ларри — мальчик, он: *he*."
       },
       {
        "t": "Grandpa",
        "why": "Дедушка — он: *he*."
       },
       {
        "t": "Grandma",
        "ok": true,
        "why": "Бабушка — она: *she*, а не he."
       }
      ],
      "why": "Он — *he*: Dad, Larry, Grandpa. Она — *she*: Grandma."
     }
    },
    {
     "q": "Кого нельзя назвать *they*?",
     "cards": [
      {
       "t": "Mum and Dad",
       "why": "Мама и папа — их двое: *they*."
      },
      {
       "t": "Larry and Lulu",
       "why": "Ларри и Лулу — их двое: *they*."
      },
      {
       "t": "Grandma and Grandpa",
       "why": "Бабушка и дедушка — их двое: *they*."
      },
      {
       "t": "Chuckles",
       "ok": true,
       "why": "Чаклз один — это *he*. *They* — когда их двое и больше."
      }
     ],
     "why": "*they* — «они», когда их двое и больше.",
     "retry": {
      "q": "Кого нельзя назвать *they*?",
      "cards": [
       {
        "t": "Lulu and Nanny Shine",
        "why": "Лулу и Нэнни Шайн — их двое: *they*."
       },
       {
        "t": "Dad and Larry",
        "why": "Папа и Ларри — их двое: *they*."
       },
       {
        "t": "Grandma and Lulu",
        "why": "Бабушка и Лулу — их двое: *they*."
       },
       {
        "t": "Grandpa",
        "ok": true,
        "why": "Дедушка один — это *he*. *They* — когда их двое и больше."
       }
      ],
      "why": "*they* — «они», когда их двое и больше."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини пары",
   "hint": "я — *I*, ты — *you*, он — *he*, она — *she*, мы — *we*, они — *they*.",
   "items": [
    {
     "pairs": [
      {
       "l": "я",
       "r": "I",
       "why": "я — *I*. Всегда с большой буквы."
      },
      {
       "l": "ты",
       "r": "you",
       "why": "ты — *you*."
      },
      {
       "l": "он",
       "r": "he",
       "why": "он — *he*."
      },
      {
       "l": "она",
       "r": "she",
       "why": "она — *she*."
      },
      {
       "l": "мы",
       "r": "we",
       "why": "мы — *we*."
      },
      {
       "l": "они",
       "r": "they",
       "why": "они — *they*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Я Ларри.",
        "r": "I'm Larry.",
        "why": "я — *I*: I'm Larry."
       },
       {
        "l": "Ты мой друг.",
        "r": "You're my friend.",
        "why": "ты — *you*: You're my friend."
       },
       {
        "l": "Он в саду.",
        "r": "He's in the garden.",
        "why": "он — *he*: He's in the garden."
       },
       {
        "l": "Она на кухне.",
        "r": "She's in the kitchen.",
        "why": "она — *she*: She's in the kitchen."
       },
       {
        "l": "Мы весёлые.",
        "r": "We're happy.",
        "why": "мы — *we*: We're happy."
       },
       {
        "l": "Они в спальне.",
        "r": "They're in the bedroom.",
        "why": "они — *they*: They're in the bedroom."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Давай знакомиться!",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Про себя: *I'm* … или *My name is* … Про мальчика — *he*, про девочку — *she*, про двоих — *they*.",
   "items": [
    {
     "names": [
      "Nanny Shine",
      "Anna"
     ],
     "scene": "Аня пришла в гости к Ларри и Лулу. Её встречает Нэнни Шайн.",
     "lines": [
      {
       "who": 0,
       "t": "Hello! I'm Nanny Shine. What's your name?"
      },
      {
       "who": 1,
       "t": "Hello! ___ Anna.",
       "opts": [
        {
         "t": "I'm",
         "ok": true,
         "why": "I'm = I am, «я»: I'm Anna."
        },
        {
         "t": "I",
         "why": "Не хватает *am*: не «I Anna», а *I'm Anna* (I am Anna)."
        },
        {
         "t": "My",
         "why": "*My* — «мой». «My Anna» — «моя Аня». Нужно *I'm Anna* или *My name is Anna*."
        }
       ]
      },
      {
       "who": 0,
       "t": "How are you, Anna?"
      },
      {
       "who": 1,
       "t": "Fine, thanks!"
      },
      {
       "who": 0,
       "t": "Look! This is Chuckles. ___ a monkey.",
       "opts": [
        {
         "t": "He's",
         "ok": true,
         "why": "Чаклз — он: *He's* a monkey."
        },
        {
         "t": "She's",
         "why": "*she* — она. А Чаклз — он, нужно *He's*."
        },
        {
         "t": "They're",
         "why": "*they* — они, когда их много. Чаклз один — *He's*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Hello, Chuckles! ___ name is Anna!",
       "opts": [
        {
         "t": "My",
         "ok": true,
         "why": "Меня зовут — *My name is* …"
        },
        {
         "t": "I'm",
         "why": "«I'm name is» — так не говорят. Меня зовут — *My name is* …"
        }
       ]
      },
      {
       "who": 0,
       "t": "And look! Larry and Lulu! ___ in the garden.",
       "opts": [
        {
         "t": "They're",
         "ok": true,
         "why": "Ларри и Лулу — их двое, они: *They're* in the garden."
        },
        {
         "t": "We're",
         "why": "*we* — «мы», про себя и других. А няня говорит про Ларри и Лулу — *they*."
        },
        {
         "t": "He's",
         "why": "*he* — он один. А Ларри и Лулу — их двое: *They're*."
        }
       ]
      }
     ],
     "why": "Про себя: *I'm* Anna / *My name is* Anna. Он — *he*, она — *she*, они — *they*.",
     "retry": {
      "names": [
       "Lulu",
       "Tom"
      ],
      "scene": "К Лулу в гости пришёл новый мальчик.",
      "lines": [
       {
        "who": 0,
        "t": "Hello! I'm Lulu. What's your name?"
       },
       {
        "who": 1,
        "t": "Hi! ___ Tom.",
        "opts": [
         {
          "t": "I'm",
          "ok": true,
          "why": "I'm = I am, «я»: I'm Tom."
         },
         {
          "t": "I",
          "why": "Не хватает *am*: не «I Tom», а *I'm Tom* (I am Tom)."
         },
         {
          "t": "My",
          "why": "*My* — «мой». «My Tom» — «мой Том». Нужно *I'm Tom* или *My name is Tom*."
         }
        ]
       },
       {
        "who": 0,
        "t": "How are you, Tom?"
       },
       {
        "who": 1,
        "t": "Fine, thanks!"
       },
       {
        "who": 0,
        "t": "This is my brother. ___ Larry.",
        "opts": [
         {
          "t": "He's",
          "ok": true,
          "why": "Брат — он: *He's* Larry."
         },
         {
          "t": "She's",
          "why": "*she* — она. А брат — он, нужно *He's*."
         },
         {
          "t": "They're",
          "why": "*they* — они, когда их много. Брат один — *He's*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Hello, Larry! ___ name is Tom!",
        "opts": [
         {
          "t": "My",
          "ok": true,
          "why": "Меня зовут — *My name is* …"
         },
         {
          "t": "I'm",
          "why": "«I'm name is» — так не говорят. Меня зовут — *My name is* …"
         }
        ]
       },
       {
        "who": 0,
        "t": "And look! Mum and Dad! ___ in the kitchen.",
        "opts": [
         {
          "t": "They're",
          "ok": true,
          "why": "Мама и папа — их двое, они: *They're* in the kitchen."
         },
         {
          "t": "We're",
          "why": "*we* — «мы», про себя и других. А Лулу говорит про маму и папу — *they*."
         },
         {
          "t": "She's",
          "why": "*she* — она одна. А мама и папа — их двое: *They're*."
         }
        ]
       }
      ],
      "why": "Про себя: *I'm* Tom / *My name is* Tom. Он — *he*, она — *she*, они — *they*."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Он или она?",
   "hint": "Мальчик, папа, дедушка, Чаклз — *he*. Девочка, мама, бабушка — *she*.",
   "items": [
    {
     "task": "Нажми на все слова, вместо которых можно сказать *he*.",
     "text": "I'm Lulu. Dad is in the garden. Mum is in the kitchen. Larry is in the bedroom. Chuckles is in the bath!",
     "ok": [
      2,
      12,
      17
     ],
     "notes": {
      "1": "Лулу — девочка, она: *she*, а не he.",
      "2": "Папа — он: *He* is in the garden.",
      "7": "Мама — она: *She* is in the kitchen, а не he.",
      "12": "Ларри — мальчик, он: *He* is in the bedroom.",
      "17": "Чаклз — он: *He* is in the bath!"
     },
     "why": "Он — *he*: Dad, Larry, Chuckles. Она — *she*: Lulu, Mum.",
     "retry": {
      "task": "Нажми на все слова, вместо которых можно сказать *she*.",
      "text": "I'm Larry. Grandma is in the living room. Grandpa is in the garden. Lulu is in the kitchen. Mum is in the bedroom.",
      "ok": [
       2,
       13,
       18
      ],
      "notes": {
       "1": "Ларри — мальчик, он: *he*, а не she.",
       "2": "Бабушка — она: *She* is in the living room.",
       "8": "Дедушка — он: *He* is in the garden, а не she.",
       "13": "Лулу — девочка, она: *She* is in the kitchen.",
       "18": "Мама — она: *She* is in the bedroom."
      },
      "why": "Она — *she*: Grandma, Lulu, Mum. Он — *he*: Larry, Grandpa."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Меня зовут — *My name is* … Я — *I'm* … Мы — *we*, они — *they*.",
   "items": [
    {
     "ru": "Меня зовут Лулу.",
     "words": [
      "My",
      "name",
      "is",
      "Lulu"
     ],
     "extra": [
      "I'm"
     ],
     "answer": "My name is Lulu.",
     "why": "Меня зовут — *My name is*: My name is Lulu.",
     "extraWhy": {
      "I'm": "*I'm* = I am. «I'm name is» — так не говорят: *My name is* Lulu."
     },
     "retry": {
      "ru": "Меня зовут Аня.",
      "words": [
       "My",
       "name",
       "is",
       "Anna"
      ],
      "extra": [
       "I'm"
      ],
      "answer": "My name is Anna.",
      "why": "Меня зовут — *My name is*: My name is Anna.",
      "extraWhy": {
       "I'm": "*I'm* = I am. «I'm name is» — так не говорят: *My name is* Anna."
      },
      "alt": [
       "Anna is my name."
      ]
     },
     "alt": [
      "Lulu is my name."
     ]
    },
    {
     "ru": "Привет, я Ларри.",
     "words": [
      "Hello,",
      "I'm",
      "Larry"
     ],
     "extra": [
      "my"
     ],
     "answer": "Hello, I'm Larry.",
     "why": "Я — *I'm* (I am): Hello, I'm Larry.",
     "extraWhy": {
      "my": "*my* — «мой». Здесь нужно *I'm* — «я»."
     },
     "retry": {
      "ru": "Привет, я Нэнни Шайн.",
      "words": [
       "Hello,",
       "I'm",
       "Nanny Shine"
      ],
      "extra": [
       "my"
      ],
      "answer": "Hello, I'm Nanny Shine.",
      "why": "Я — *I'm* (I am): Hello, I'm Nanny Shine.",
      "extraWhy": {
       "my": "*my* — «мой». Здесь нужно *I'm* — «я»."
      }
     }
    },
    {
     "ru": "Они в саду.",
     "words": [
      "They",
      "are",
      "in",
      "the",
      "garden"
     ],
     "extra": [
      "We"
     ],
     "answer": "They are in the garden.",
     "why": "Они — *they*: They are in the garden.",
     "extraWhy": {
      "We": "*We* — «мы». А здесь «они» — *They*."
     },
     "retry": {
      "ru": "Мы на кухне.",
      "words": [
       "We",
       "are",
       "in",
       "the",
       "kitchen"
      ],
      "extra": [
       "They"
      ],
      "answer": "We are in the kitchen.",
      "why": "Мы — *we*: We are in the kitchen.",
      "extraWhy": {
       "They": "*They* — «они». А здесь «мы» — *We*."
      },
      "wrong": [
       {
        "a": "are we in the kitchen",
        "why": "Когда *are* стоит первым, получается вопрос «Мы на кухне?». А нам надо рассказать: We *are* in the kitchen."
       }
      ]
     },
     "wrong": [
      {
       "a": "are they in the garden",
       "why": "Когда *are* стоит первым, получается вопрос «Они в саду?». А нам надо рассказать: They *are* in the garden."
      }
     ]
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "Мальчик — *he*, девочка — *she*, двое — *they*. «Я» — *I*, всегда с большой буквы. Меня зовут — *My name is*.",
   "items": [
    {
     "q": "Правильно ли написано?",
     "rows": [
      {
       "s": "My name is Lulu.",
       "ok": true,
       "why": "Меня зовут — My name is … Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "I Larry.",
       "ok": false,
       "why": "Не хватает *am*: I'm Larry (I am Larry).",
       "brief": "Нужно: I'm Larry."
      },
      {
       "s": "This is Larry. She's my brother.",
       "ok": false,
       "why": "Ларри — мальчик, брат: *He's* my brother.",
       "brief": "Ларри — he."
      },
      {
       "s": "Mum and Dad are in the garden. They're happy.",
       "ok": true,
       "why": "Мама и папа — их двое: *they*. Всё верно.",
       "brief": "Двое — they. Верно."
      },
      {
       "s": "i'm Anna.",
       "ok": false,
       "why": "*I* всегда пишем с большой буквы: I'm Anna.",
       "brief": "I — с большой буквы."
      },
      {
       "s": "This is Grandma. She's in the kitchen.",
       "ok": true,
       "why": "Бабушка — она: *she*. Всё верно.",
       "brief": "Бабушка — she. Верно."
      }
     ],
     "why": "I — я, you — ты, he — он, she — она, it — он/она/оно (предмет), we — мы, they — они. Меня зовут — My name is …",
     "retry": {
      "q": "Правильно ли написано?",
      "rows": [
       {
        "s": "I'm Nanny Shine.",
        "ok": true,
        "why": "I'm = I am, «я». Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "My name Anna.",
        "ok": false,
        "why": "Не хватает *is*: My name is Anna.",
        "brief": "Нужно: My name is Anna."
       },
       {
        "s": "This is Lulu. He's my sister.",
        "ok": false,
        "why": "Лулу — девочка, сестра: *She's* my sister.",
        "brief": "Лулу — she."
       },
       {
        "s": "Larry and I are in the garden. We're happy.",
        "ok": true,
        "why": "Ларри и я — это «мы»: *we*. Всё верно.",
        "brief": "Ларри и я — we. Верно."
       },
       {
        "s": "Hello, i'm Tom.",
        "ok": false,
        "why": "*I* всегда пишем с большой буквы: Hello, I'm Tom.",
        "brief": "I — с большой буквы."
       },
       {
        "s": "This is Chuckles. He's a monkey.",
        "ok": true,
        "why": "Чаклз — он: *he*. Всё верно.",
        "brief": "Чаклз — he. Верно."
       }
      ],
      "why": "I — я, you — ты, he — он, she — она, it — он/она/оно (предмет), we — мы, they — они. Меня зовут — My name is …"
     }
    }
   ]
  }
 ]
};
