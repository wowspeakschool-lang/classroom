/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-to-be-am-is-are",
 "grade": 3,
 "group": "7-9",
 "module": "Module 1 · School days",
 "topic": "to be (Present)",
 "title": "To be: am, is, are — все лица",
 "video": "7+/To be am, is, are+school subjects.mp4",
 "memo": {
  "rule": "По-русски «Я ученик», а по-английски нужно ещё слово: I *am* a pupil. Какое — {p:am}, {b:is} или {o:are}, — смотри, *кто*.",
  "table": {
   "head": [
    "",
    "Полностью",
    "Коротко"
   ],
   "rows": [
    [
     "*I*\nя",
     "I {p:am} nine.\nМне девять лет.",
     "I{p:'m} nine."
    ],
    [
     "*he, she, it*\nодин: Larry, my pen",
     "She {b:is} my friend.\nОна мой друг.",
     "he{b:'s}\nshe{b:'s}\nit{b:'s}"
    ],
    [
     "*you*\nты, вы",
     "You {o:are} a pupil.\nТы ученик.",
     "you{o:'re}"
    ],
    [
     "*we, they*\nмного: Tom and Ben",
     "We {o:are} at school.\nМы в школе.",
     "we{o:'re}\nthey{o:'re}"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "I is nine.",
    "good": "I am nine.",
    "why": "С *I* — только *am*."
   },
   {
    "bad": "Larry are my brother.",
    "good": "Larry is my brother.",
    "why": "Ларри один — *is*."
   },
   {
    "bad": "Tom and Ben is my friends.",
    "good": "Tom and Ben are my friends.",
    "why": "Их двое — *are*."
   }
  ],
  "remember": "{p:am} — только с *I*. Один (he, she, it) — {b:is}. Двое и больше — {o:are}. С *you* — тоже {o:are}.",
  "note": "Коротко: от *am* остаётся *'m*, от *is* — *'s*, от *are* — *'re*. Знак ' стоит там, где пропала буква.",
  "examples": [
   {
    "en": "I'm a pupil.",
    "ru": "Я ученик."
   },
   {
    "en": "My favourite subject is Art.",
    "ru": "Мой любимый предмет — рисование."
   },
   {
    "en": "It's a ruler.",
    "ru": "Это линейка."
   },
   {
    "en": "You're my friend.",
    "ru": "Ты мой друг."
   },
   {
    "en": "We are at school.",
    "ru": "Мы в школе."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Am, is или are? Разложи карточки",
   "say": "Какое слово нужно после них: am, is или are?",
   "hint": "*am* — только с I. *is* — один человек или предмет. *are* — you, we, they и когда их двое и больше.",
   "items": [
    {
     "cols": [
      "*am*",
      "*is*",
      "*are*"
     ],
     "why": "I → am. Один (he, she, it) → is. You, we, they и двое и больше → are.",
     "cards": [
      {
       "t": "I",
       "c": 0,
       "why": "С *I* — только *am*: I am."
      },
      {
       "t": "my teacher",
       "c": 1,
       "why": "Учитель один — это *he* или *she*, значит *is*: my teacher is."
      },
      {
       "t": "my schoolbag",
       "c": 1,
       "why": "Портфель — один предмет, *it*, значит *is*: my schoolbag is."
      },
      {
       "t": "Lulu",
       "c": 1,
       "why": "Лулу одна — это *she*, значит *is*: Lulu is."
      },
      {
       "t": "you",
       "c": 2,
       "why": "С *you* всегда *are*: you are."
      },
      {
       "t": "we",
       "c": 2,
       "why": "*we* — «мы», нас много: we are."
      },
      {
       "t": "Tom and Ben",
       "c": 2,
       "why": "Том и Бен — их двое, это *they*: Tom and Ben are."
      }
     ],
     "retry": {
      "cols": [
       "*am*",
       "*is*",
       "*are*"
      ],
      "why": "I → am. Один (he, she, it) → is. You, we, they и двое и больше → are.",
      "cards": [
       {
        "t": "I",
        "c": 0,
        "why": "С *I* — только *am*: I am."
       },
       {
        "t": "it",
        "c": 1,
        "why": "*it* — один предмет, значит *is*: it is."
       },
       {
        "t": "Nanny Shine",
        "c": 1,
        "why": "Нэнни Шайн одна — это *she*, значит *is*: Nanny Shine is."
       },
       {
        "t": "my favourite subject",
        "c": 1,
        "why": "Любимый предмет один — *it*, значит *is*: my favourite subject is."
       },
       {
        "t": "they",
        "c": 2,
        "why": "*they* — «они», их много: they are."
       },
       {
        "t": "my pens",
        "c": 2,
        "why": "Ручек много (pen*s*) — это *they*: my pens are."
       },
       {
        "t": "you",
        "c": 2,
        "why": "С *you* всегда *are*: you are."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Как прошёл день в школе?",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Посмотри, кто стоит перед пропуском: I — *am*; один (he, she, it) — *is*; you, we, they и двое и больше — *are*.",
   "items": [
    {
     "names": [
      "Nanny Shine",
      "Larry"
     ],
     "scene": "Ларри пришёл из школы и рассказывает Нэнни Шайн про свой день.",
     "lines": [
      {
       "who": 0,
       "t": "Hello, Larry! Tell me about school!"
      },
      {
       "who": 1,
       "t": "My teacher ___ very nice!",
       "opts": [
        {
         "t": "is",
         "ok": true,
         "why": "Учитель один — это *he* или *she*, поэтому *is*: My teacher is very nice."
        },
        {
         "t": "are",
         "why": "*are* — когда их много. А учитель один — нужно *is*."
        },
        {
         "t": "am",
         "why": "*am* — только для *I*. Про учителя говорим *is*."
        }
       ]
      },
      {
       "who": 0,
       "t": "That's great! And who are your friends?"
      },
      {
       "who": 1,
       "t": "Tom and Ben ___ my friends.",
       "opts": [
        {
         "t": "are",
         "ok": true,
         "why": "Том и Бен — их двое, это *they*, поэтому *are*."
        },
        {
         "t": "is",
         "why": "*is* — для одного. А Тома и Бена двое — нужно *are*."
        },
        {
         "t": "am",
         "why": "*am* — только для *I*. Том и Бен — это *they*, нужно *are*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Art is my favourite subject. I ___ very happy at school!",
       "opts": [
        {
         "t": "am",
         "ok": true,
         "why": "Перед пропуском *I* — значит *am*: I am very happy."
        },
        {
         "t": "is",
         "why": "*is* — для he, she, it. С *I* говорим *am*."
        },
        {
         "t": "are",
         "why": "*are* — для you, we, they. С *I* говорим *am*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Wonderful! Where's Lulu?"
      },
      {
       "who": 1,
       "t": "She ___ in the garden with Chuckles.",
       "opts": [
        {
         "t": "is",
         "ok": true,
         "why": "*She* — она одна, поэтому *is*: She is in the garden."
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
      }
     ],
     "why": "I — *am*. Один (my teacher, she) — *is*. Двое и больше (Tom and Ben) — *are*.",
     "retry": {
      "names": [
       "Lulu",
       "Nanny Shine"
      ],
      "scene": "Лулу показывает Нэнни Шайн свои новые школьные вещи.",
      "lines": [
       {
        "who": 0,
        "t": "Look, Nanny Shine! This ___ my new schoolbag.",
        "opts": [
         {
          "t": "is",
          "ok": true,
          "why": "Портфель один — *is*: This is my new schoolbag."
         },
         {
          "t": "are",
          "why": "*are* — когда предметов много. Портфель один — нужно *is*."
         },
         {
          "t": "am",
          "why": "*am* — только для *I*. Про портфель говорим *is*."
         }
        ]
       },
       {
        "who": 1,
        "t": "It's lovely! What's in it?"
       },
       {
        "who": 0,
        "t": "My books and my pencil case. My pencils ___ red and blue.",
        "opts": [
         {
          "t": "are",
          "ok": true,
          "why": "Карандашей много (pencil*s*) — это *they*, поэтому *are*."
         },
         {
          "t": "is",
          "why": "*is* — для одного предмета. А карандашей много — нужно *are*."
         },
         {
          "t": "am",
          "why": "*am* — только для *I*. Карандаши — это *they*, нужно *are*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Very nice!"
       },
       {
        "who": 0,
        "t": "And look! Chuckles ___ in my schoolbag too!",
        "opts": [
         {
          "t": "is",
          "ok": true,
          "why": "Чаклз один — это *he*, поэтому *is*: Chuckles is in my schoolbag."
         },
         {
          "t": "are",
          "why": "*are* — когда их много. Чаклз один — нужно *is*."
         },
         {
          "t": "am",
          "why": "*am* — только для *I*. Про Чаклза говорим *is*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Oh, Chuckles! You ___ so funny!",
        "opts": [
         {
          "t": "are",
          "ok": true,
          "why": "С *you* всегда *are*: You are so funny."
         },
         {
          "t": "is",
          "why": "*is* — для he, she, it. С *you* всегда *are*."
         },
         {
          "t": "am",
          "why": "*am* — только для *I*. С *you* — *are*."
         }
        ]
       }
      ],
      "why": "I — *am*. Один (schoolbag, Chuckles) — *is*. Много (pencils) и *you* — *are*."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Скажи короче",
   "say": "Соедини полное предложение с коротким.",
   "hint": "В короткой форме от *am* остаётся *'m*, от *is* — *'s*, от *are* — *'re*.",
   "items": [
    {
     "pairs": [
      {
       "l": "I am at school.",
       "r": "I'm at school.",
       "why": "I am = *I'm*."
      },
      {
       "l": "He is at school.",
       "r": "He's at school.",
       "why": "He is = *He's*."
      },
      {
       "l": "She is at school.",
       "r": "She's at school.",
       "why": "She is = *She's*."
      },
      {
       "l": "You are at school.",
       "r": "You're at school.",
       "why": "You are = *You're*."
      },
      {
       "l": "We are at school.",
       "r": "We're at school.",
       "why": "We are = *We're*."
      },
      {
       "l": "They are at school.",
       "r": "They're at school.",
       "why": "They are = *They're*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I am nine.",
        "r": "I'm nine.",
        "why": "I am = *I'm*."
       },
       {
        "l": "It is a ruler.",
        "r": "It's a ruler.",
        "why": "It is = *It's*."
       },
       {
        "l": "He is my friend.",
        "r": "He's my friend.",
        "why": "He is = *He's*."
       },
       {
        "l": "You are a pupil.",
        "r": "You're a pupil.",
        "why": "You are = *You're*."
       },
       {
        "l": "We are in class.",
        "r": "We're in class.",
        "why": "We are = *We're*."
       },
       {
        "l": "They are my books.",
        "r": "They're my books.",
        "why": "They are = *They're*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "say": "Лулу рассказывает про школу. Но в рассказе есть ошибки.",
   "hint": "Проверь каждое am, is, are: кто стоит перед ним? I — *am*, один — *is*, двое и больше — *are*.",
   "items": [
    {
     "task": "Нажми на все *am, is, are*, которые стоят неправильно.",
     "text": "I am Lulu. Larry are my brother. My favourite subject is Art. Tom and Ben is our friends. They are funny.",
     "ok": [
      4,
      15
     ],
     "notes": {
      "1": "С *I* — *am*, стоит правильно.",
      "4": "Ларри один — это *he*, нужно *is*: Larry is my brother.",
      "10": "Любимый предмет один — *is* стоит правильно.",
      "15": "Том и Бен — их двое, нужно *are*: Tom and Ben are our friends.",
      "19": "*They* — их много, *are* стоит правильно."
     },
     "why": "I — *am*. Один (Larry, my favourite subject) — *is*. Двое и больше (Tom and Ben, they) — *are*.",
     "retry": {
      "task": "Нажми на все *am, is, are*, которые стоят неправильно.",
      "text": "I am Larry. My schoolbag are new. My pens are red. My friend Tom is in my class. He am funny.",
      "ok": [
       5,
       19
      ],
      "notes": {
       "1": "С *I* — *am*, стоит правильно.",
       "5": "Портфель один — нужно *is*: My schoolbag is new.",
       "9": "Ручек много (pen*s*) — *are* стоит правильно.",
       "14": "Том один — *is* стоит правильно.",
       "19": "*am* — только для *I*. С *he* нужно *is*: He is funny."
      },
      "why": "I — *am*. Один (my schoolbag, Tom, he) — *is*. Много (my pens) — *are*."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "say": "Посмотри на короткие формы: правильно ли сказано?",
   "hint": "I — *'m* (am). He, she, it — *'s* (is). You, we, they — *'re* (are).",
   "items": [
    {
     "q": "Правильно ли сказано?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I'm nine.",
       "ok": true,
       "why": "I'm = I am. С *I* — *am*, всё верно.",
       "brief": "I — *'m*."
      },
      {
       "s": "She's my friend.",
       "ok": true,
       "why": "She's = she is. С *she* — *is*, всё верно.",
       "brief": "She — *'s*."
      },
      {
       "s": "We's at school.",
       "ok": false,
       "why": "*we* — «мы», нужно *are*: We're at school (We are at school).",
       "brief": "We — *'re*."
      },
      {
       "s": "It's a pencil case.",
       "ok": true,
       "why": "It's = it is. Пенал один — *is*, всё верно.",
       "brief": "It — *'s*."
      },
      {
       "s": "They is my pens.",
       "ok": false,
       "why": "*they* — их много, нужно *are*: They are my pens (They're my pens).",
       "brief": "They — *are*."
      }
     ],
     "why": "I — *am* ('m). He, she, it — *is* ('s). You, we, they — *are* ('re).",
     "retry": {
      "q": "Правильно ли сказано?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "He's my brother.",
        "ok": true,
        "why": "He's = he is. С *he* — *is*, всё верно.",
        "brief": "He — *'s*."
       },
       {
        "s": "Lulu are my sister.",
        "ok": false,
        "why": "Лулу одна — это *she*, нужно *is*: Lulu is my sister.",
        "brief": "Один — *is*."
       },
       {
        "s": "You're a pupil.",
        "ok": true,
        "why": "You're = you are. С *you* — *are*, всё верно.",
        "brief": "You — *'re*."
       },
       {
        "s": "I is happy.",
        "ok": false,
        "why": "С *I* — только *am*: I am happy (I'm happy).",
        "brief": "I — *am*."
       },
       {
        "s": "They're in class.",
        "ok": true,
        "why": "They're = they are. С *they* — *are*, всё верно.",
        "brief": "They — *'re*."
       }
      ],
      "why": "I — *am* ('m). He, she, it — *is* ('s). You, we, they — *are* ('re)."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "Сначала — кто (I, we, my subject), потом *am, is* или *are*, потом всё остальное.",
   "items": [
    {
     "ru": "Мой любимый предмет — английский.",
     "words": [
      "My",
      "favourite",
      "subject",
      "is",
      "English"
     ],
     "extra": [
      "are"
     ],
     "answer": "My favourite subject is English.",
     "alt": [
      "English is my favourite subject."
     ],
     "why": "Предмет один — *is*: My favourite subject is English.",
     "extraWhy": {
      "are": "*are* — когда их много. Любимый предмет один — нужно *is*."
     },
     "retry": {
      "ru": "Мои карандаши синие.",
      "words": [
       "My",
       "pencils",
       "are",
       "blue"
      ],
      "extra": [
       "is"
      ],
      "answer": "My pencils are blue.",
      "why": "Карандашей много (pencil*s*) — *are*: My pencils are blue.",
      "extraWhy": {
       "is": "*is* — для одного предмета. Карандашей много — нужно *are*."
      }
     }
    },
    {
     "ru": "Мы в школе.",
     "words": [
      "We",
      "are",
      "at",
      "school"
     ],
     "extra": [
      "am"
     ],
     "answer": "We are at school.",
     "why": "*We* — нас много, поэтому *are*.",
     "extraWhy": {
      "am": "*am* — только для *I*. С *we* — *are*."
     },
     "wrong": [
      {
       "a": "are we at school",
       "why": "Когда *are* стоит первым, получается вопрос «Мы в школе?». А нам надо рассказать: *We are* at school."
      }
     ],
     "retry": {
      "ru": "Я ученик.",
      "words": [
       "I",
       "am",
       "a",
       "pupil"
      ],
      "extra": [
       "is"
      ],
      "answer": "I am a pupil.",
      "why": "С *I* — только *am*: I am a pupil.",
      "extraWhy": {
       "is": "*is* — для he, she, it. С *I* — *am*."
      },
      "wrong": [
       {
        "a": "am i a pupil",
        "why": "Когда *am* стоит первым, получается вопрос «Я ученик?». А нам надо рассказать: *I am* a pupil."
       }
      ]
     }
    }
   ]
  }
 ]
};
