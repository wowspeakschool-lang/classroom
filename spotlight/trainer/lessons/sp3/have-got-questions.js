/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-have-got-questions",
 "grade": 3,
 "group": "7-9",
 "module": "Module 5 · Furry friends!",
 "topic": "have got",
 "title": "Have you got …? Has it got …?",
 "video": "7+/Have got Yes No questions  animals.mp4",
 "memo": {
  "rule": "Спрашиваем «У тебя есть …?» — ставим {p:Have} или {p:Has} *первым*. В коротком ответе слово *got* не говорим.",
  "table": {
   "head": [
    "",
    "I, you, we, they",
    "he, she, it\n(один)"
   ],
   "rows": [
    [
     "Вопрос",
     "{p:Have} you got a pet?\nУ тебя есть питомец?",
     "{p:Has} Lulu got a cat?\nУ Лулу есть кошка?"
    ],
    [
     "{g:Да}",
     "{g:Yes}, I {g:have}.\nДа, есть.",
     "{g:Yes}, she {g:has}.\nДа, есть."
    ],
    [
     "{r:Нет}",
     "{r:No}, I {r:haven't}.\nНет.",
     "{r:No}, she {r:hasn't}.\nНет."
    ]
   ]
  },
  "tables": [
   {
    "title": "Рассказ или вопрос?",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "Рассказ",
      "Larry {b:has} got a dog.\nУ Ларри есть собака."
     ],
     [
      "Вопрос",
      "{p:Has} Larry got a dog?\nУ Ларри есть собака?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Larry has got a dog?",
    "good": "Has Larry got a dog?",
    "why": "В вопросе *Has* — первым."
   },
   {
    "bad": "Has you got a cat?",
    "good": "Have you got a cat?",
    "why": "С *you* — *Have*."
   },
   {
    "bad": "Yes, she has got.",
    "good": "Yes, she has.",
    "why": "*got* в коротком ответе не нужен."
   }
  ],
  "remember": "Спросили {p:Have} …? — отвечай {g:have} / {r:haven't}.\nСпросили {p:Has} …? — отвечай {g:has} / {r:hasn't}.\nИ не сокращай: {g:Yes, I have.}",
  "note": "В ответе вместо имени — he, she, it, they: Has *Lulu* got a cat? — Yes, *she* has.",
  "examples": [
   {
    "en": "Have you got a pet? — Yes, I have.",
    "ru": "У тебя есть питомец? — Да, есть."
   },
   {
    "en": "Has Larry got a cat? — No, he hasn't.",
    "ru": "У Ларри есть кошка? — Нет."
   },
   {
    "en": "Has your rabbit got long ears? — Yes, it has.",
    "ru": "У твоего кролика длинные уши? — Да."
   },
   {
    "en": "Have they got a horse? — No, they haven't.",
    "ru": "У них есть лошадь? — Нет."
   }
  ]
 },
 "exercises": [
  {
   "type": "dialogue",
   "title": "Есть ли у тебя питомец?",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "В вопросе *Have* / *Has* — первым. Отвечаем тем же словом и без got: *Have* … ? — Yes, I *have*. *Has* … ? — No, she *hasn't*.",
   "items": [
    {
     "names": [
      "Lulu",
      "Larry"
     ],
     "scene": "Лулу и Ларри расспрашивают друг друга о питомцах.",
     "lines": [
      {
       "who": 0,
       "t": "Larry, ___ you got a pet?",
       "opts": [
        {
         "t": "have",
         "ok": true,
         "why": "С *you* — *Have*: Have you got a pet?"
        },
        {
         "t": "has",
         "why": "*Has* — когда спрашиваем про одного: he, she, it. С *you* — *Have you got …?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, I ___. I've got a parrot.",
       "opts": [
        {
         "t": "have",
         "ok": true,
         "why": "Спросили *Have you …?* — отвечаем *Yes, I have.*"
        },
        {
         "t": "has",
         "why": "С *I* — всегда *have*: Yes, I have."
        },
        {
         "t": "have got",
         "why": "*got* в коротком ответе не говорим: Yes, I have."
        }
       ]
      },
      {
       "who": 0,
       "t": "___ it got a long tail?",
       "opts": [
        {
         "t": "Has",
         "ok": true,
         "why": "Попугай один (*it*) — *Has it got …?*"
        },
        {
         "t": "Have",
         "why": "*Have* — с I, you, we, they. Попугай один (*it*) — *Has it got …?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, it has. And you? Have you got a cat?"
      },
      {
       "who": 0,
       "t": "No, I ___. But I've got a rabbit!",
       "opts": [
        {
         "t": "haven't",
         "ok": true,
         "why": "Спросили *Have you …?* — отвечаем *No, I haven't.*"
        },
        {
         "t": "hasn't",
         "why": "С *I* — *haven't*: No, I haven't."
        },
        {
         "t": "haven't got",
         "why": "*got* в коротком ответе не говорим: No, I haven't."
        }
       ]
      }
     ],
     "why": "В вопросе *Have* / *Has* — первым. В ответе — то же слово, без got: Yes, I have. / No, I haven't.",
     "retry": {
      "names": [
       "Nanny Shine",
       "Larry"
      ],
      "scene": "Нэнни Шайн расспрашивает Ларри про питомцев Лулу и его друзей.",
      "lines": [
       {
        "who": 0,
        "t": "Larry, ___ Lulu got a mouse?",
        "opts": [
         {
          "t": "has",
          "ok": true,
          "why": "Лулу одна (*she*) — *Has Lulu got …?*"
         },
         {
          "t": "have",
          "why": "*Have* — с I, you, we, they. Лулу одна — *Has Lulu got …?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "No, she ___. She's got a rabbit.",
        "opts": [
         {
          "t": "hasn't",
          "ok": true,
          "why": "Спросили *Has …?* — отвечаем *No, she hasn't.*"
         },
         {
          "t": "haven't",
          "why": "С *she* — *hasn't*: No, she hasn't."
         },
         {
          "t": "hasn't got",
          "why": "*got* в коротком ответе не говорим: No, she hasn't."
         }
        ]
       },
       {
        "who": 0,
        "t": "___ your friends got a dog?",
        "opts": [
         {
          "t": "Have",
          "ok": true,
          "why": "Друзей много (*they*) — *Have your friends got …?*"
         },
         {
          "t": "Has",
          "why": "*Has* — когда спрашиваем про одного. Друзей много (friend*s*) — *Have*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, they ___. It's very funny!",
        "opts": [
         {
          "t": "have",
          "ok": true,
          "why": "Спросили *Have …?* — отвечаем *Yes, they have.*"
         },
         {
          "t": "has",
          "why": "С *they* — *have*: Yes, they have."
         },
         {
          "t": "have got",
          "why": "*got* в коротком ответе не говорим: Yes, they have."
         }
        ]
       }
      ],
      "why": "В вопросе *Have* / *Has* — первым. В ответе — то же слово, без got: Yes, they have. / No, she hasn't."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три вопроса составлены правильно, один — нет.",
   "hint": "*Have* — с I, you, we, they и когда их двое. *Has* — с he, she, it и когда один.",
   "items": [
    {
     "q": "Какой вопрос составлен *неправильно*?",
     "cards": [
      {
       "t": "Have you got a pet?",
       "why": "С *you* — *Have*: всё верно."
      },
      {
       "t": "Has Chuckles got a ball?",
       "why": "Чаклз один — *Has*: всё верно."
      },
      {
       "t": "Have they got a horse?",
       "why": "С *they* — *Have*: всё верно."
      },
      {
       "t": "Has you got a frog?",
       "ok": true,
       "why": "С *you* — нужно *Have*: Have you got a frog?"
      }
     ],
     "why": "*Have* — с you, they. *Has* — когда один (Chuckles). Ошибка: Has you → *Have you got a frog?*",
     "retry": {
      "q": "Какой вопрос составлен *неправильно*?",
      "cards": [
       {
        "t": "Has she got a cat?",
        "why": "С *she* — *Has*: всё верно."
       },
       {
        "t": "Have we got a parrot?",
        "why": "С *we* — *Have*: всё верно."
       },
       {
        "t": "Has the rabbit got long ears?",
        "why": "Кролик один — *Has*: всё верно."
       },
       {
        "t": "Have Lulu got a mouse?",
        "ok": true,
        "why": "Лулу одна (*she*) — нужно *Has*: Has Lulu got a mouse?"
       }
      ],
      "why": "*Have* — с we. *Has* — когда один (she, кролик, Лулу). Ошибка: Have Lulu → *Has Lulu got a mouse?*"
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "Вопрос начинается с *Has* или *Have*, потом — *кто*, потом *got* и *что*.",
   "items": [
    {
     "ru": "У твоей кошки длинный хвост?",
     "words": [
      "has",
      "your",
      "cat",
      "got",
      "a",
      "long",
      "tail"
     ],
     "extra": [
      "have"
     ],
     "answer": "Has your cat got a long tail?",
     "why": "Кошка одна (*it*) — вопрос начинаем с *Has*: Has your cat got a long tail?",
     "extraWhy": {
      "have": "*Have* — с I, you, we, they. Кошка одна — *Has*."
     },
     "wrong": [
      {
       "a": "your cat has got a long tail",
       "why": "Так получился рассказ, а не вопрос. В вопросе *Has* — первым: Has your cat got a long tail?"
      }
     ],
     "retry": {
      "ru": "У Ларри есть попугай?",
      "words": [
       "has",
       "Larry",
       "got",
       "a",
       "parrot"
      ],
      "extra": [
       "have"
      ],
      "answer": "Has Larry got a parrot?",
      "why": "Ларри один (*he*) — вопрос начинаем с *Has*: Has Larry got a parrot?",
      "extraWhy": {
       "have": "*Have* — с I, you, we, they. Ларри один — *Has*."
      },
      "wrong": [
       {
        "a": "Larry has got a parrot",
        "why": "Так получился рассказ, а не вопрос. В вопросе *Has* — первым: Has Larry got a parrot?"
       }
      ]
     }
    },
    {
     "ru": "У тебя есть лошадь?",
     "words": [
      "have",
      "you",
      "got",
      "a",
      "horse"
     ],
     "extra": [
      "has"
     ],
     "answer": "Have you got a horse?",
     "why": "С *you* — вопрос начинаем с *Have*: Have you got a horse?",
     "extraWhy": {
      "has": "*Has* — когда спрашиваем про одного: he, she, it. С *you* — *Have*."
     },
     "wrong": [
      {
       "a": "you have got a horse",
       "why": "Так получился рассказ, а не вопрос. В вопросе *Have* — первым: Have you got a horse?"
      }
     ],
     "retry": {
      "ru": "У них есть собака?",
      "words": [
       "have",
       "they",
       "got",
       "a",
       "dog"
      ],
      "extra": [
       "has"
      ],
      "answer": "Have they got a dog?",
      "why": "С *they* — вопрос начинаем с *Have*: Have they got a dog?",
      "extraWhy": {
       "has": "*Has* — когда спрашиваем про одного: he, she, it. С *they* — *Have*."
      },
      "wrong": [
       {
        "a": "they have got a dog",
        "why": "Так получился рассказ, а не вопрос. В вопросе *Have* — первым: Have they got a dog?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно ли ответили?",
   "hint": "Спросили *Have* — отвечаем *have* / *haven't*. Спросили *Has* — *has* / *hasn't*. В ответе нет got и нет сокращения 've.",
   "items": [
    {
     "q": "Правильно ли ответили на вопрос?",
     "rows": [
      {
       "s": "Have you got a cat? — Yes, I have.",
       "ok": true,
       "why": "Спросили *Have you …?* — *Yes, I have.* Всё верно.",
       "brief": "*Have you …?* — Yes, I have."
      },
      {
       "s": "Has Lulu got a rabbit? — Yes, she have.",
       "ok": false,
       "why": "Спросили *Has …?*, и с *she* — *has*: Yes, she has.",
       "brief": "С *she* — *has*."
      },
      {
       "s": "Have they got a dog? — No, they haven't got.",
       "ok": false,
       "why": "*got* в коротком ответе не говорим: No, they haven't.",
       "brief": "В ответе — без got."
      },
      {
       "s": "Has your frog got a tail? — No, it hasn't.",
       "ok": true,
       "why": "Спросили *Has …?* — *No, it hasn't.* Всё верно.",
       "brief": "*Has …?* — No, it hasn't."
      },
      {
       "s": "Have you got a parrot? — Yes, I've.",
       "ok": false,
       "why": "В коротком ответе не сокращаем: Yes, I have.",
       "brief": "Не *I've*, а *I have*."
      },
      {
       "s": "Has Larry got a mouse? — Yes, he has.",
       "ok": true,
       "why": "Спросили *Has Larry …?* — *Yes, he has.* Всё верно.",
       "brief": "*Has …?* — Yes, he has."
      }
     ],
     "why": "Ответ — тем же словом, что в вопросе: *Have* → have / haven't, *Has* → has / hasn't. Без got и без 've.",
     "retry": {
      "q": "Правильно ли ответили на вопрос?",
      "rows": [
       {
        "s": "Has Chuckles got a ball? — Yes, he has.",
        "ok": true,
        "why": "Спросили *Has …?* — *Yes, he has.* Всё верно.",
        "brief": "*Has …?* — Yes, he has."
       },
       {
        "s": "Have you got a horse? — No, I hasn't.",
        "ok": false,
        "why": "С *I* — *haven't*: No, I haven't.",
        "brief": "С *I* — *haven't*."
       },
       {
        "s": "Has your rabbit got long ears? — Yes, it has got.",
        "ok": false,
        "why": "*got* в коротком ответе не говорим: Yes, it has.",
        "brief": "В ответе — без got."
       },
       {
        "s": "Have Larry and Lulu got a cat? — No, they haven't.",
        "ok": true,
        "why": "Ларри и Лулу — *they*: No, they haven't. Всё верно.",
        "brief": "Двое — *they haven't*."
       },
       {
        "s": "Has Nanny Shine got a parrot? — No, he hasn't.",
        "ok": false,
        "why": "Нэнни Шайн — она (*she*): No, she hasn't.",
        "brief": "Нэнни Шайн — *she*."
       },
       {
        "s": "Have you got a frog? — Yes, I have.",
        "ok": true,
        "why": "Спросили *Have you …?* — *Yes, I have.* Всё верно.",
        "brief": "*Have you …?* — Yes, I have."
       }
      ],
      "why": "Ответ — тем же словом, что в вопросе, и с he, she, it, they вместо имени. Без got."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос и ответ",
   "say": "Соедини каждый вопрос с ответом.",
   "hint": "Смотри, *кто* в вопросе: Lulu — she, Larry — he, you — I. И *Have* или *Has*?",
   "items": [
    {
     "pairs": [
      {
       "l": "Have you got a pet?",
       "r": "Yes, I have.",
       "why": "Спросили *you* — отвечаем про себя: *Yes, I have.*"
      },
      {
       "l": "Has Lulu got a cat?",
       "r": "No, she hasn't.",
       "why": "Лулу — *she*, и вопрос с *Has*: *No, she hasn't.*"
      },
      {
       "l": "Has Larry got a parrot?",
       "r": "Yes, he has.",
       "why": "Ларри — *he*, и вопрос с *Has*: *Yes, he has.*"
      },
      {
       "l": "Have they got a horse?",
       "r": "No, they haven't.",
       "why": "Вопрос про *they* с *Have*: *No, they haven't.*"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Has your rabbit got long ears?",
        "r": "Yes, it has.",
        "why": "Кролик — *it*, и вопрос с *Has*: *Yes, it has.*"
       },
       {
        "l": "Have you got a mouse?",
        "r": "No, I haven't.",
        "why": "Спросили *you* — отвечаем про себя: *No, I haven't.*"
       },
       {
        "l": "Has Nanny Shine got a cat?",
        "r": "Yes, she has.",
        "why": "Нэнни Шайн — *she*, и вопрос с *Has*: *Yes, she has.*"
       },
       {
        "l": "Have your friends got a frog?",
        "r": "No, they haven't.",
        "why": "Друзья — *they*, и вопрос с *Have*: *No, they haven't.*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери короткий ответ",
   "say": "Выбери, как правильно закончить ответ.",
   "hint": "В вопросе *Have* / *Has* — первым. Отвечаем тем же словом и без got: *Have* … ? — Yes, I *have*. *Has* … ? — No, she *hasn't*.",
   "items": [
    {
     "q": "Has Chuckles got a ball? — Yes, ___",
     "opts": [
      {
       "t": "he has.",
       "ok": true,
       "why": "Спросили *Has …?* — отвечаем *Yes, he has.*"
      },
      {
       "t": "he have.",
       "why": "*have* — с I, you, we, they. Чаклз один (*he*): Yes, he has."
      },
      {
       "t": "he is.",
       "why": "*is* — это «есть, является». Спросили *Has …?* — отвечаем тоже *has*: Yes, he has."
      }
     ],
     "retry": {
      "q": "Has your mouse got a long tail? — Yes, ___",
      "opts": [
       {
        "t": "it has.",
        "ok": true,
        "why": "Спросили *Has …?* — отвечаем *Yes, it has.*"
       },
       {
        "t": "it have.",
        "why": "*have* — с I, you, we, they. Мышка одна (*it*): Yes, it has."
       },
       {
        "t": "it is.",
        "why": "*is* — это «есть, является». Спросили *Has …?* — отвечаем тоже *has*: Yes, it has."
       }
      ]
     }
    },
    {
     "q": "Have you got a horse? — No, ___",
     "opts": [
      {
       "t": "I haven't.",
       "ok": true,
       "why": "Спросили *Have you …?* — отвечаем *No, I haven't.*"
      },
      {
       "t": "I hasn't.",
       "why": "С *I* — всегда *have*: No, I haven't."
      },
      {
       "t": "I'm not.",
       "why": "*I'm not* — это «я не …». Спросили *Have …?* — отвечаем *No, I haven't.*"
      }
     ],
     "retry": {
      "q": "Have Larry and Lulu got a frog? — No, ___",
      "opts": [
       {
        "t": "they haven't.",
        "ok": true,
        "why": "Спросили *Have …?* — отвечаем *No, they haven't.*"
       },
       {
        "t": "they hasn't.",
        "why": "Ларри и Лулу — их двое (*they*): No, they haven't."
       },
       {
        "t": "they aren't.",
        "why": "*aren't* — это «не являются». Спросили *Have …?* — отвечаем *No, they haven't.*"
       }
      ]
     }
    }
   ]
  }
 ]
};
