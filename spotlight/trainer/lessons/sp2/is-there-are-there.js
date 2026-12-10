/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp2-is-there-are-there",
 "grade": 2,
 "group": "7-9",
 "module": "Module 4 · My Toys!",
 "topic": "There is / There are",
 "title": "Is there…? Are there…?",
 "memo": {
  "rule": "Спрашиваем «Есть ли…?» — ставим {b:Is} или {o:Are} *первым*.",
  "table": {
   "head": [
    "",
    "{b:Один} предмет",
    "{o:Много} предметов"
   ],
   "rows": [
    [
     "Вопрос",
     "{b:Is} there a ball?\nЕсть мяч?",
     "{o:Are} there car{o:s}?\nЕсть машинки?"
    ],
    [
     "{g:Да}",
     "Yes, there {b:is}.\nДа.",
     "Yes, there {o:are}.\nДа."
    ],
    [
     "{r:Нет}",
     "No, there {b:isn't}.\nНет.",
     "No, there {o:aren't}.\nНет."
    ]
   ]
  },
  "tables": [
   {
    "title": "Как сделать вопрос",
    "head": [
     "Рассказ",
     "Вопрос"
    ],
    "rows": [
     [
      "There {b:is} a doll.\nЕсть кукла.",
      "{b:Is} there a doll?\nЕсть кукла?"
     ],
     [
      "There {o:are} dolls.\nЕсть куклы.",
      "{o:Are} there dolls?\nЕсть куклы?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Are there a ball?",
    "good": "Is there a ball?",
    "why": "Мяч один — *Is*."
   },
   {
    "bad": "Is there dolls?",
    "good": "Are there dolls?",
    "why": "Кукол много — *Are*."
   },
   {
    "bad": "Is there a doll? — No, there aren't.",
    "good": "Is there a doll? — No, there isn't.",
    "why": "Спросили *Is* — отвечаем *isn't*."
   }
  ],
  "remember": "Отвечаем *тем же словом*, что в начале вопроса: {b:Is} …? → there {b:is} / {b:isn't}. {o:Are} …? → there {o:are} / {o:aren't}.",
  "note": "В ответе «да» не сокращаем: Yes, there is. Yes, there are.",
  "examples": [
   {
    "en": "Is there a teddy bear in the toy box? — Yes, there is.",
    "ru": "В ящике для игрушек есть мишка? — Да."
   },
   {
    "en": "Are there toy soldiers? — No, there aren't.",
    "ru": "Тут есть солдатики? — Нет."
   },
   {
    "en": "Is there a ball under the bed? — No, there isn't.",
    "ru": "Под кроватью есть мяч? — Нет."
   },
   {
    "en": "Are there dolls on the shelf? — Yes, there are.",
    "ru": "На полке есть куклы? — Да."
   }
  ]
 },
 "exercises": [
  {
   "type": "odd",
   "title": "Какой вопрос с ошибкой?",
   "say": "Три вопроса правильные, один — нет.",
   "hint": "Один предмет (*a* …) — *Is there*. Много (слово на *-s*) — *Are there*.",
   "items": [
    {
     "q": "Найди вопрос с ошибкой.",
     "cards": [
      {
       "t": "Is there a doll?",
       "why": "Кукла одна (*a* doll) — *Is there*. Всё верно."
      },
      {
       "t": "Are there cars?",
       "why": "Машинок много (car*s*) — *Are there*. Всё верно."
      },
      {
       "t": "Are there a ball?",
       "ok": true,
       "why": "Мяч один (*a* ball) — нужно *Is there* a ball?"
      },
      {
       "t": "Is there a jack-in-the-box?",
       "why": "Игрушка одна (*a* jack-in-the-box) — *Is there*. Всё верно."
      }
     ],
     "why": "*Is there* …? — про один предмет (a doll, a ball). *Are there* …? — про много (cars).",
     "retry": {
      "q": "Найди вопрос с ошибкой.",
      "cards": [
       {
        "t": "Is there a teddy bear?",
        "why": "Мишка один (*a* teddy bear) — *Is there*. Всё верно."
       },
       {
        "t": "Are there dolls?",
        "why": "Кукол много (doll*s*) — *Are there*. Всё верно."
       },
       {
        "t": "Is there toy soldiers?",
        "ok": true,
        "why": "Солдатиков много (toy soldier*s*) — нужно *Are there* toy soldiers?"
       },
       {
        "t": "Are there balls?",
        "why": "Мячей много (ball*s*) — *Are there*. Всё верно."
       }
      ],
      "why": "*Is there* …? — про один предмет (a teddy bear). *Are there* …? — про много (dolls, toy soldiers, balls)."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "say": "Нажимай на слова по порядку.",
   "hint": "В вопросе *is* или *are* стоит *первым*, перед there.",
   "items": [
    {
     "ru": "В ящике для игрушек есть мяч?",
     "words": [
      "is",
      "there",
      "a",
      "ball",
      "in",
      "the",
      "toy box"
     ],
     "answer": "Is there a ball in the toy box?",
     "why": "В вопросе *is* стоит первым: *Is there* a ball …?",
     "wrong": [
      {
       "a": "there is a ball in the toy box",
       "why": "Так получилось «В ящике есть мяч» — это не вопрос. В вопросе *is* встаёт перед there."
      }
     ],
     "retry": {
      "ru": "Под кроватью есть машинка?",
      "words": [
       "is",
       "there",
       "a",
       "car",
       "under",
       "the",
       "bed"
      ],
      "answer": "Is there a car under the bed?",
      "why": "В вопросе *is* стоит первым: *Is there* a car …?",
      "wrong": [
       {
        "a": "there is a car under the bed",
        "why": "Так получилось «Под кроватью есть машинка» — это не вопрос. В вопросе *is* встаёт перед there."
       }
      ]
     }
    },
    {
     "ru": "На полке есть куклы?",
     "words": [
      "are",
      "there",
      "dolls",
      "on",
      "the",
      "shelf"
     ],
     "answer": "Are there dolls on the shelf?",
     "why": "Кукол много — *are*, и в вопросе оно стоит первым: *Are there* dolls …?",
     "wrong": [
      {
       "a": "there are dolls on the shelf",
       "why": "Так получилось «На полке есть куклы» — это не вопрос. В вопросе *are* встаёт перед there."
      }
     ],
     "retry": {
      "ru": "В саду есть собаки?",
      "words": [
       "are",
       "there",
       "dogs",
       "in",
       "the",
       "garden"
      ],
      "answer": "Are there dogs in the garden?",
      "why": "Собак много — *are*, и в вопросе оно стоит первым: *Are there* dogs …?",
      "wrong": [
       {
        "a": "there are dogs in the garden",
        "why": "Так получилось «В саду есть собаки» — это не вопрос. В вопросе *are* встаёт перед there."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Где мишка?",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Один — *Is there*, много — *Are there*. Отвечаем тем же словом: Is …? → there *is* / there *isn't*.",
   "items": [
    {
     "names": [
      "Lulu",
      "Grandma"
     ],
     "scene": "Лулу не может найти своего мишку. Бабушка помогает его искать.",
     "lines": [
      {
       "who": 0,
       "t": "Grandma, where's my teddy bear?"
      },
      {
       "who": 1,
       "t": "___ there a teddy bear in the toy box?",
       "opts": [
        {
         "t": "Is",
         "ok": true,
         "why": "Мишка один (*a* teddy bear) — *Is there*."
        },
        {
         "t": "Are",
         "why": "*Are there* — про много. Мишка один (*a* teddy bear) — *Is there*."
        }
       ]
      },
      {
       "who": 0,
       "t": "No, there ___.",
       "opts": [
        {
         "t": "isn't",
         "ok": true,
         "why": "Спросили *Is there* …? — отвечаем «нет» так: No, there *isn't*."
        },
        {
         "t": "aren't",
         "why": "*aren't* — ответ на Are there …? А бабушка спросила *Is there* — значит, No, there *isn't*."
        },
        {
         "t": "is",
         "why": "После *No* нужно «нет»: No, there *isn't*. *is* — это «да»."
        }
       ]
      },
      {
       "who": 1,
       "t": "___ there toys under the bed?",
       "opts": [
        {
         "t": "Are",
         "ok": true,
         "why": "Игрушек много (toy*s*) — *Are there*."
        },
        {
         "t": "Is",
         "why": "*Is there* — про один предмет. *toys* — много, поэтому *Are there*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes, there ___! Look! My teddy bear!",
       "opts": [
        {
         "t": "are",
         "ok": true,
         "why": "Спросили *Are there* …? — отвечаем «да» так: Yes, there *are*."
        },
        {
         "t": "is",
         "why": "*is* — ответ на Is there …? А бабушка спросила *Are there* — значит, Yes, there *are*."
        },
        {
         "t": "aren't",
         "why": "*aren't* — это «нет». А Лулу говорит *Yes* — значит, Yes, there *are*."
        }
       ]
      }
     ],
     "why": "Один — *Is there* …? Много — *Are there* …? В ответе то же слово: there *is* / *isn't*, there *are* / *aren't*.",
     "retry": {
      "names": [
       "Larry",
       "Grandpa"
      ],
      "scene": "Ларри хочет поиграть с дедушкой в футбол.",
      "lines": [
       {
        "who": 0,
        "t": "Grandpa, let's play football!"
       },
       {
        "who": 1,
        "t": "OK! ___ there a ball in your room?",
        "opts": [
         {
          "t": "Is",
          "ok": true,
          "why": "Мяч один (*a* ball) — *Is there*."
         },
         {
          "t": "Are",
          "why": "*Are there* — про много. Мяч один (*a* ball) — *Is there*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, there ___. It's under the bed.",
        "opts": [
         {
          "t": "is",
          "ok": true,
          "why": "Спросили *Is there* …? — отвечаем «да» так: Yes, there *is*."
         },
         {
          "t": "are",
          "why": "*are* — ответ на Are there …? А дедушка спросил *Is there* — значит, Yes, there *is*."
         },
         {
          "t": "isn't",
          "why": "*isn't* — это «нет». А Ларри говорит *Yes* — значит, Yes, there *is*."
         }
        ]
       },
       {
        "who": 1,
        "t": "___ there dogs in the garden?",
        "opts": [
         {
          "t": "Are",
          "ok": true,
          "why": "Собак много (dog*s*) — *Are there*."
         },
         {
          "t": "Is",
          "why": "*Is there* — про один предмет. *dogs* — много, поэтому *Are there*."
         }
        ]
       },
       {
        "who": 0,
        "t": "No, there ___. Let's go!",
        "opts": [
         {
          "t": "aren't",
          "ok": true,
          "why": "Спросили *Are there* …? — отвечаем «нет» так: No, there *aren't*."
         },
         {
          "t": "isn't",
          "why": "*isn't* — ответ на Is there …? А дедушка спросил *Are there* — значит, No, there *aren't*."
         },
         {
          "t": "are",
          "why": "После *No* нужно «нет»: No, there *aren't*. *are* — это «да»."
         }
        ]
       }
      ],
      "why": "Один — *Is there* …? Много — *Are there* …? В ответе то же слово: there *is* / *isn't*, there *are* / *aren't*."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Ответь на вопрос",
   "say": "В скобках сказано, что есть на самом деле. Выбери ответ.",
   "hint": "На *Is there* …? отвечаем there *is* / *isn't*. На *Are there* …? — there *are* / *aren't*.",
   "items": [
    {
     "q": "(В ящике есть кукла.) Is there a doll in the toy box?",
     "opts": [
      {
       "t": "Yes, there is.",
       "ok": true,
       "why": "Кукла есть. Спросили *Is there* — отвечаем Yes, there *is*."
      },
      {
       "t": "Yes, there are.",
       "why": "*are* — ответ на Are there …? Спросили *Is there* — Yes, there *is*."
      },
      {
       "t": "No, there isn't.",
       "why": "Кукла в ящике есть, значит, ответ «да»: Yes, there is."
      }
     ],
     "retry": {
      "q": "(Под кроватью нет мяча.) Is there a ball under the bed?",
      "opts": [
       {
        "t": "No, there isn't.",
        "ok": true,
        "why": "Мяча нет. Спросили *Is there* — отвечаем No, there *isn't*."
       },
       {
        "t": "No, there aren't.",
        "why": "*aren't* — ответ на Are there …? Спросили *Is there* — No, there *isn't*."
       },
       {
        "t": "Yes, there is.",
        "why": "Мяча под кроватью нет, значит, ответ «нет»: No, there isn't."
       }
      ]
     }
    },
    {
     "q": "(В ящике нет машинок.) Are there cars in the toy box?",
     "opts": [
      {
       "t": "No, there aren't.",
       "ok": true,
       "why": "Машинок нет. Спросили *Are there* — отвечаем No, there *aren't*."
      },
      {
       "t": "No, there isn't.",
       "why": "*isn't* — ответ на Is there …? Спросили *Are there* — No, there *aren't*."
      },
      {
       "t": "Yes, there are.",
       "why": "Машинок в ящике нет, значит, ответ «нет»: No, there aren't."
      }
     ],
     "retry": {
      "q": "(В саду есть собаки.) Are there dogs in the garden?",
      "opts": [
       {
        "t": "Yes, there are.",
        "ok": true,
        "why": "Собаки есть. Спросили *Are there* — отвечаем Yes, there *are*."
       },
       {
        "t": "Yes, there is.",
        "why": "*is* — ответ на Is there …? Спросили *Are there* — Yes, there *are*."
       },
       {
        "t": "No, there aren't.",
        "why": "Собаки в саду есть, значит, ответ «да»: Yes, there are."
       }
      ]
     }
    },
    {
     "q": "(На полке три мишки.) Are there teddy bears on the shelf?",
     "opts": [
      {
       "t": "Yes, there are.",
       "ok": true,
       "why": "Мишки есть. Спросили *Are there* — отвечаем Yes, there *are*."
      },
      {
       "t": "Yes, there is.",
       "why": "*is* — ответ на Is there …? Спросили *Are there* — Yes, there *are*."
      },
      {
       "t": "No, there aren't.",
       "why": "Мишки на полке есть, значит, ответ «да»: Yes, there are."
      }
     ],
     "retry": {
      "q": "(На столе есть торт.) Is there a cake on the table?",
      "opts": [
       {
        "t": "Yes, there is.",
        "ok": true,
        "why": "Торт есть. Спросили *Is there* — отвечаем Yes, there *is*."
       },
       {
        "t": "Yes, there are.",
        "why": "*are* — ответ на Are there …? Спросили *Is there* — Yes, there *is*."
       },
       {
        "t": "No, there isn't.",
        "why": "Торт на столе есть, значит, ответ «да»: Yes, there is."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Какой ответ «да»?",
   "say": "Ответ на все вопросы — «да». Разложи вопросы по ответам.",
   "hint": "Вопрос начинается с *Is* — ответ there *is*. С *Are* — there *are*.",
   "items": [
    {
     "cols": [
      "Yes, there *is*.",
      "Yes, there *are*."
     ],
     "why": "Отвечаем тем же словом, что в начале вопроса: *Is* there …? → Yes, there *is*. *Are* there …? → Yes, there *are*.",
     "cards": [
      {
       "t": "Is there a bed in your room?",
       "c": 0,
       "why": "Вопрос с *Is there* — Yes, there *is*."
      },
      {
       "t": "Are there toys in your room?",
       "c": 1,
       "why": "Вопрос с *Are there* — Yes, there *are*."
      },
      {
       "t": "Is there a rocking horse?",
       "c": 0,
       "why": "Вопрос с *Is there* — Yes, there *is*."
      },
      {
       "t": "Are there dolls on the shelf?",
       "c": 1,
       "why": "Вопрос с *Are there* — Yes, there *are*."
      },
      {
       "t": "Is there a cat in the garden?",
       "c": 0,
       "why": "Вопрос с *Is there* — Yes, there *is*."
      },
      {
       "t": "Are there two chairs in the kitchen?",
       "c": 1,
       "why": "Вопрос с *Are there* — Yes, there *are*."
      }
     ],
     "retry": {
      "cols": [
       "Yes, there *is*.",
       "Yes, there *are*."
      ],
      "why": "Отвечаем тем же словом, что в начале вопроса: *Is* there …? → Yes, there *is*. *Are* there …? → Yes, there *are*.",
      "cards": [
       {
        "t": "Is there a ball in the toy box?",
        "c": 0,
        "why": "Вопрос с *Is there* — Yes, there *is*."
       },
       {
        "t": "Are there cars under the bed?",
        "c": 1,
        "why": "Вопрос с *Are there* — Yes, there *are*."
       },
       {
        "t": "Is there a doll on the chair?",
        "c": 0,
        "why": "Вопрос с *Is there* — Yes, there *is*."
       },
       {
        "t": "Are there toy soldiers in the box?",
        "c": 1,
        "why": "Вопрос с *Are there* — Yes, there *are*."
       },
       {
        "t": "Is there a teddy bear on the bed?",
        "c": 0,
        "why": "Вопрос с *Is there* — Yes, there *is*."
       },
       {
        "t": "Are there three balls in the garden?",
        "c": 1,
        "why": "Вопрос с *Are there* — Yes, there *are*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "Один — *Is there*, много — *Are there*. Ответ — тем же словом: is / isn't, are / aren't.",
   "items": [
    {
     "q": "Всё ли здесь правильно?",
     "rows": [
      {
       "s": "Is there a ball? — Yes, there is.",
       "ok": true,
       "why": "Мяч один — *Is there*, и ответ тем же словом: Yes, there *is*.",
       "brief": "Is …? → there is."
      },
      {
       "s": "Are there cars? — Yes, there is.",
       "ok": false,
       "why": "Спросили *Are there* — отвечаем тем же словом: Yes, there *are*.",
       "brief": "На Are there — there *are*."
      },
      {
       "s": "Is there dolls in the box?",
       "ok": false,
       "why": "Кукол много (doll*s*) — нужно *Are there* dolls in the box?",
       "brief": "Много — *Are there*."
      },
      {
       "s": "Are there toy soldiers? — No, there aren't.",
       "ok": true,
       "why": "Солдатиков много — *Are there*, ответ «нет»: No, there *aren't*.",
       "brief": "Are …? → there aren't."
      },
      {
       "s": "Is there a doll? — No, there aren't.",
       "ok": false,
       "why": "Спросили *Is there* — отвечаем: No, there *isn't*.",
       "brief": "На Is there — there *isn't*."
      }
     ],
     "why": "*Is there* …? — один, ответ there *is* / *isn't*. *Are there* …? — много, ответ there *are* / *aren't*.",
     "retry": {
      "q": "Всё ли здесь правильно?",
      "rows": [
       {
        "s": "Are there dolls? — Yes, there are.",
        "ok": true,
        "why": "Кукол много — *Are there*, и ответ тем же словом: Yes, there *are*.",
        "brief": "Are …? → there are."
       },
       {
        "s": "Is there a teddy bear? — Yes, there are.",
        "ok": false,
        "why": "Спросили *Is there* — отвечаем тем же словом: Yes, there *is*.",
        "brief": "На Is there — there *is*."
       },
       {
        "s": "Are there a car under the bed?",
        "ok": false,
        "why": "Машинка одна (*a* car) — нужно *Is there* a car under the bed?",
        "brief": "Один — *Is there*."
       },
       {
        "s": "Is there a cat in the garden? — No, there isn't.",
        "ok": true,
        "why": "Кошка одна — *Is there*, ответ «нет»: No, there *isn't*.",
        "brief": "Is …? → there isn't."
       },
       {
        "s": "Are there balls? — No, there isn't.",
        "ok": false,
        "why": "Спросили *Are there* — отвечаем: No, there *aren't*.",
        "brief": "На Are there — there *aren't*."
       }
      ],
      "why": "*Is there* …? — один, ответ there *is* / *isn't*. *Are there* …? — много, ответ there *are* / *aren't*."
     }
    }
   ]
  }
 ]
};
