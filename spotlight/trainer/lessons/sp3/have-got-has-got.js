/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-have-got-has-got",
 "grade": 3,
 "group": "7-9",
 "module": "Module 5 · Furry friends!",
 "topic": "have got",
 "title": "have got / has got / haven't got",
 "memo": {
  "rule": "*have got / has got* — «у меня есть», «у него есть». Смотри, *кто* это: один (he, she, it) или нет.",
  "table": {
   "head": [
    "",
    "{g:Есть}",
    "{r:Нет}"
   ],
   "rows": [
    [
     "I, you,\nwe, they",
     "I {o:have got} a cat.\nУ меня есть кошка.",
     "We {o:haven't got} a dog.\nУ нас нет собаки."
    ],
    [
     "he, she, it\n(один)",
     "Lulu {b:has got} a rabbit.\nУ Лулу есть кролик.",
     "My frog {b:hasn't got} a tail.\nУ моей лягушки нет хвоста."
    ]
   ]
  },
  "tables": [
   {
    "title": "Полностью и коротко — одно и то же",
    "head": [
     "Полностью",
     "Коротко",
     "По-русски"
    ],
    "rows": [
     [
      "I {o:have} got",
      "I{o:'ve} got",
      "у меня есть"
     ],
     [
      "they {o:have} got",
      "they{o:'ve} got",
      "у них есть"
     ],
     [
      "he {b:has} got",
      "he{b:'s} got",
      "у него есть"
     ],
     [
      "we {o:have} {r:not} got",
      "we {o:have}{r:n't} got",
      "у нас нет"
     ],
     [
      "she {b:has} {r:not} got",
      "she {b:has}{r:n't} got",
      "у неё нет"
     ]
    ]
   },
   {
    "title": "Что можно рассказать",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "Что у кого\n*есть*",
      "Larry {b:has got} a parrot.\nУ Ларри есть попугай."
     ],
     [
      "*Какой* он\n(как выглядит)",
      "My horse {b:has got} a long tail.\nУ моей лошади длинный хвост."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Lulu have got a rabbit.",
    "good": "Lulu has got a rabbit.",
    "why": "Лулу одна — *has*."
   },
   {
    "bad": "I has got a cat.",
    "good": "I have got a cat.",
    "why": "С *I* — всегда *have*."
   },
   {
    "bad": "Larry and Lulu has got a dog.",
    "good": "Larry and Lulu have got a dog.",
    "why": "Их двое (*they*) — *have*."
   }
  ],
  "remember": "*Один* (he, she, it, Lulu, my cat) — {b:has got}.\nI, you, we, they и *двое* (Larry and Lulu) — {o:have got}.",
  "examples": [
   {
    "en": "I've got a white rabbit.",
    "ru": "У меня есть белый кролик."
   },
   {
    "en": "My rabbit has got long ears.",
    "ru": "У моего кролика длинные уши."
   },
   {
    "en": "Chuckles hasn't got a ball.",
    "ru": "У Чаклза нет мяча."
   },
   {
    "en": "We haven't got a horse.",
    "ru": "У нас нет лошади."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Have got или has got?",
   "say": "Разложи карточки: с кем говорим *have got*, а с кем — *has got*?",
   "hint": "*Один* (he, she, it, Лулу, мой кролик) — *has*. I, you, we, they и *двое* (Larry and Lulu) — *have*.",
   "items": [
    {
     "cols": [
      "*have got*",
      "*has got*"
     ],
     "why": "I, you, we, they и двое-трое — *have got*. Один (he, she, it, Лулу, Чаклз, мой кролик) — *has got*.",
     "cards": [
      {
       "t": "I",
       "c": 0,
       "why": "С *I* — всегда *have got*: I have got a cat."
      },
      {
       "t": "Lulu",
       "c": 1,
       "why": "Лулу одна (*she*) — *has got*: Lulu has got a rabbit."
      },
      {
       "t": "we",
       "c": 0,
       "why": "С *we* — *have got*: we have got a dog."
      },
      {
       "t": "my rabbit",
       "c": 1,
       "why": "Кролик один (*it*) — *has got*: my rabbit has got long ears."
      },
      {
       "t": "Larry and Lulu",
       "c": 0,
       "why": "Ларри и Лулу — их двое (*they*), поэтому *have got*."
      },
      {
       "t": "Chuckles",
       "c": 1,
       "why": "Чаклз один (*he*) — *has got*: Chuckles has got a ball."
      }
     ],
     "retry": {
      "cols": [
       "*have got*",
       "*has got*"
      ],
      "why": "I, you, we, they и двое-трое — *have got*. Один (he, she, it, Нэнни Шайн, мышка) — *has got*.",
      "cards": [
       {
        "t": "you",
        "c": 0,
        "why": "С *you* — *have got*: you have got a parrot."
       },
       {
        "t": "Nanny Shine",
        "c": 1,
        "why": "Нэнни Шайн одна (*she*) — *has got*."
       },
       {
        "t": "they",
        "c": 0,
        "why": "С *they* — *have got*: they have got a horse."
       },
       {
        "t": "the mouse",
        "c": 1,
        "why": "Мышка одна (*it*) — *has got*: the mouse has got a long tail."
       },
       {
        "t": "my cats",
        "c": 0,
        "why": "*cats* — кошек много (*they*), поэтому *have got*."
       },
       {
        "t": "he",
        "c": 1,
        "why": "С *he* — *has got*: he has got a frog."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Полностью и коротко",
   "say": "Соедини полную форму с короткой.",
   "hint": "*'ve* — это have, *'s* — это has, *n't* — это not.",
   "items": [
    {
     "pairs": [
      {
       "l": "I have got",
       "r": "I've got",
       "why": "*have* коротко — *'ve*: I've got."
      },
      {
       "l": "she has got",
       "r": "she's got",
       "why": "*has* коротко — *'s*: she's got."
      },
      {
       "l": "we have not got",
       "r": "we haven't got",
       "why": "*have not* коротко — *haven't*: we haven't got."
      },
      {
       "l": "he has not got",
       "r": "he hasn't got",
       "why": "*has not* коротко — *hasn't*: he hasn't got."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "you have got",
        "r": "you've got",
        "why": "*have* коротко — *'ve*: you've got."
       },
       {
        "l": "he has got",
        "r": "he's got",
        "why": "*has* коротко — *'s*: he's got."
       },
       {
        "l": "they have not got",
        "r": "they haven't got",
        "why": "*have not* коротко — *haven't*: they haven't got."
       },
       {
        "l": "Lulu has not got",
        "r": "Lulu hasn't got",
        "why": "*has not* коротко — *hasn't*: Lulu hasn't got."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Мой питомец",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "*Один* (he, she, it, Лулу, мой кролик) — *has*. I, you, we, they и *двое* (Larry and Lulu) — *have*. Нет — *haven't* / *hasn't*.",
   "items": [
    {
     "names": [
      "Lulu",
      "Larry"
     ],
     "scene": "Лулу и Ларри рассказывают друг другу о своих питомцах.",
     "lines": [
      {
       "who": 0,
       "t": "Larry, I ___ got a new pet! It's a rabbit.",
       "opts": [
        {
         "t": "have",
         "ok": true,
         "why": "С *I* — *have got*: I have got a new pet."
        },
        {
         "t": "has",
         "why": "*has* — когда один: he, she, it. А с *I* всегда *have*: I have got a new pet."
        }
       ]
      },
      {
       "who": 1,
       "t": "Wow! Is it big?"
      },
      {
       "who": 0,
       "t": "No, it's small. It ___ got long ears and a short tail.",
       "opts": [
        {
         "t": "has",
         "ok": true,
         "why": "Кролик один (*it*) — *has got*: It has got long ears."
        },
        {
         "t": "have",
         "why": "*have* — с I, you, we, they. Кролик один (*it*) — *has got*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I ___ got a rabbit. But I've got a frog!",
       "opts": [
        {
         "t": "haven't",
         "ok": true,
         "why": "С *I* — *haven't got*: I haven't got a rabbit."
        },
        {
         "t": "hasn't",
         "why": "*hasn't* — когда один: he, she, it. С *I* — *haven't got*."
        }
       ]
      },
      {
       "who": 0,
       "t": "A frog? Ha-ha! It ___ got a tail!",
       "opts": [
        {
         "t": "hasn't",
         "ok": true,
         "why": "Лягушка одна (*it*), и хвоста у неё нет — *hasn't got*."
        },
        {
         "t": "haven't",
         "why": "*haven't* — с I, you, we, they. Лягушка одна (*it*) — *hasn't got*."
        }
       ]
      }
     ],
     "why": "I, you, we, they — *have got* / *haven't got*. Один (he, she, it) — *has got* / *hasn't got*.",
     "retry": {
      "names": [
       "Nanny Shine",
       "Lulu"
      ],
      "scene": "Нэнни Шайн и Лулу пришли на ферму и смотрят на животных.",
      "lines": [
       {
        "who": 0,
        "t": "Look, Lulu! This horse ___ got a long white tail.",
        "opts": [
         {
          "t": "has",
          "ok": true,
          "why": "Лошадь одна (*it*) — *has got*: This horse has got a long white tail."
         },
         {
          "t": "have",
          "why": "*have* — с I, you, we, they. Лошадь одна (*it*) — *has got*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes! And the cats ___ got long tails too.",
        "opts": [
         {
          "t": "have",
          "ok": true,
          "why": "*cats* — кошек много (*they*), поэтому *have got*."
         },
         {
          "t": "has",
          "why": "*has* — когда один. Кошек много (cat*s*) — *have got*."
         }
        ]
       },
       {
        "who": 0,
        "t": "We ___ got a horse at home.",
        "opts": [
         {
          "t": "haven't",
          "ok": true,
          "why": "С *we* — *haven't got*: We haven't got a horse."
         },
         {
          "t": "hasn't",
          "why": "*hasn't* — когда один: he, she, it. С *we* — *haven't got*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, and Larry ___ got a dog. He's got a mouse!",
        "opts": [
         {
          "t": "hasn't",
          "ok": true,
          "why": "Ларри один (*he*) — *hasn't got*: Larry hasn't got a dog."
         },
         {
          "t": "haven't",
          "why": "*haven't* — с I, you, we, they. Ларри один (*he*) — *hasn't got*."
         }
        ]
       }
      ],
      "why": "I, you, we, they и много (cats) — *have got* / *haven't got*. Один (he, she, it) — *has got* / *hasn't got*."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "Посмотри, кто стоит первым: один (he, she, it) — *has* / *hasn't*; I, you, we, they и двое — *have* / *haven't*.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "My horse has got a long tail.",
       "ok": true,
       "why": "Лошадь одна — *has got*. Всё верно.",
       "brief": "Лошадь одна — *has got*."
      },
      {
       "s": "Larry and Lulu has got a dog.",
       "ok": false,
       "why": "Ларри и Лулу — их двое (*they*), нужно *have got*: Larry and Lulu have got a dog.",
       "brief": "Их двое — *have got*."
      },
      {
       "s": "I've got a white rabbit.",
       "ok": true,
       "why": "*I've got* = I have got. Всё верно.",
       "brief": "*I've got* = I have got."
      },
      {
       "s": "The frog haven't got a tail.",
       "ok": false,
       "why": "Лягушка одна (*it*) — нужно *hasn't got*: The frog hasn't got a tail.",
       "brief": "Лягушка одна — *hasn't got*."
      },
      {
       "s": "We haven't got a parrot.",
       "ok": true,
       "why": "С *we* — *haven't got*. Всё верно.",
       "brief": "С *we* — *haven't got*."
      },
      {
       "s": "She have got a mouse.",
       "ok": false,
       "why": "С *she* — *has got*: She has got a mouse.",
       "brief": "С *she* — *has got*."
      }
     ],
     "why": "Один (he, she, it) — *has got* / *hasn't got*. I, you, we, they и двое — *have got* / *haven't got*.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "Chuckles has got big ears.",
        "ok": true,
        "why": "Чаклз один — *has got*. Всё верно.",
        "brief": "Чаклз один — *has got*."
       },
       {
        "s": "I has got a black cat.",
        "ok": false,
        "why": "С *I* — всегда *have got*: I have got a black cat.",
        "brief": "С *I* — *have got*."
       },
       {
        "s": "They've got two horses.",
        "ok": true,
        "why": "*They've got* = they have got. Всё верно.",
        "brief": "*They've got* = they have got."
       },
       {
        "s": "My rabbit hasn't got a long tail.",
        "ok": true,
        "why": "Кролик один — *hasn't got*. Всё верно.",
        "brief": "Кролик один — *hasn't got*."
       },
       {
        "s": "You hasn't got a frog.",
        "ok": false,
        "why": "С *you* — *haven't got*: You haven't got a frog.",
        "brief": "С *you* — *haven't got*."
       },
       {
        "s": "Nanny Shine have got a parrot.",
        "ok": false,
        "why": "Нэнни Шайн одна (*she*) — нужно *has got*: Nanny Shine has got a parrot.",
        "brief": "Нэнни Шайн одна — *has got*."
       }
      ],
      "why": "Один (he, she, it) — *has got* / *hasn't got*. I, you, we, they — *have got* / *haven't got*."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "Сначала — *кто*, потом *has got* или *have got* (нет — *hasn't* / *haven't got*), потом — *что*.",
   "items": [
    {
     "ru": "У моей мышки длинный хвост.",
     "words": [
      "my",
      "mouse",
      "has",
      "got",
      "a",
      "long",
      "tail"
     ],
     "extra": [
      "have"
     ],
     "answer": "My mouse has got a long tail.",
     "why": "Мышка одна (*it*) — *has got*: My mouse has got a long tail.",
     "extraWhy": {
      "have": "*have* — с I, you, we, they. Мышка одна — *has*."
     },
     "wrong": [
      {
       "a": "has my mouse got a long tail",
       "why": "Когда *has* стоит первым, получается вопрос. А нам надо рассказать: My mouse has got a long tail."
      }
     ],
     "retry": {
      "ru": "У Чаклза большие уши.",
      "words": [
       "Chuckles",
       "has",
       "got",
       "big",
       "ears"
      ],
      "extra": [
       "have"
      ],
      "answer": "Chuckles has got big ears.",
      "why": "Чаклз один (*he*) — *has got*: Chuckles has got big ears.",
      "extraWhy": {
       "have": "*have* — с I, you, we, they. Чаклз один — *has*."
      },
      "wrong": [
       {
        "a": "has Chuckles got big ears",
        "why": "Когда *has* стоит первым, получается вопрос. А нам надо рассказать: Chuckles has got big ears."
       }
      ]
     }
    },
    {
     "ru": "У нас нет лошади.",
     "words": [
      "we",
      "haven't",
      "got",
      "a",
      "horse"
     ],
     "extra": [
      "hasn't"
     ],
     "answer": "We haven't got a horse.",
     "why": "С *we* — *haven't got*: We haven't got a horse.",
     "extraWhy": {
      "hasn't": "*hasn't* — когда один: he, she, it. С *we* — *haven't*."
     },
     "retry": {
      "ru": "У Лулу нет собаки.",
      "words": [
       "Lulu",
       "hasn't",
       "got",
       "a",
       "dog"
      ],
      "extra": [
       "haven't"
      ],
      "answer": "Lulu hasn't got a dog.",
      "why": "Лулу одна (*she*) — *hasn't got*: Lulu hasn't got a dog.",
      "extraWhy": {
       "haven't": "*haven't* — с I, you, we, they. Лулу одна — *hasn't*."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Посмотри, кто стоит перед словом: один (he, she, it) — *has* / *hasn't*; I, you, we, they и двое — *have* / *haven't*.",
   "items": [
    {
     "task": "Нажми на все *has, have, hasn't, haven't*, которые стоят неправильно.",
     "text": "Larry has got a parrot. It have got a long red tail. Lulu and Larry haven't got a cat. Nanny Shine haven't got a horse.",
     "ok": [
      6,
      21
     ],
     "notes": {
      "1": "Ларри один — *has got* стоит правильно.",
      "6": "Попугай один (*it*) — нужно *has got*: It has got a long red tail.",
      "15": "Лулу и Ларри — их двое (*they*), *haven't got* стоит правильно.",
      "21": "Нэнни Шайн одна (*she*) — нужно *hasn't got*: Nanny Shine hasn't got a horse."
     },
     "why": "Один (he, she, it, Ларри, попугай) — *has* / *hasn't*. I, you, we, they и двое (Lulu and Larry) — *have* / *haven't*.",
     "retry": {
      "task": "Нажми на все *has, have, hasn't, haven't*, которые стоят неправильно.",
      "text": "I have got a white mouse. It has got pink ears. Larry and Chuckles has got a red ball. We hasn't got a dog.",
      "ok": [
       14,
       20
      ],
      "notes": {
       "1": "С *I* — *have got* стоит правильно.",
       "7": "Мышка одна (*it*) — *has got* стоит правильно.",
       "14": "Ларри и Чаклз — их двое (*they*), нужно *have got*: Larry and Chuckles have got a red ball.",
       "20": "С *we* — нужно *haven't got*: We haven't got a dog."
      },
      "why": "Один (he, she, it, мышка) — *has* / *hasn't*. I, you, we, they и двое (Larry and Chuckles) — *have* / *haven't*."
     }
    }
   ]
  }
 ]
};
