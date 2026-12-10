/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp2-plurals-es",
 "grade": 2,
 "group": "7-9",
 "module": "Module 2 · My Birthday!",
 "topic": "Plurals (regular)",
 "title": "Много: + -es",
 "video": "7+/Plurals -es, -ies, -ves.mp4",
 "memo": {
  "rule": "Когда предметов *много*, добавляем {o:-s}. А если слово кончается на {p:ch}, добавляем {o:-es}.",
  "table": {
   "head": [
    "",
    "{b:Один}",
    "{o:Много}"
   ],
   "rows": [
    [
     "Обычно",
     "an apple\nяблоко",
     "apple{o:s}\nяблоки"
    ],
    [
     "Обычно",
     "an egg\nяйцо",
     "egg{o:s}\nяйца"
    ],
    [
     "Конец {p:ch}",
     "a sandwi{p:ch}\nбутерброд",
     "sandwich{o:es}\nбутерброды"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "sandwichs",
    "good": "sandwiches",
    "why": "Конец *ch* — добавляем *-es*."
   },
   {
    "bad": "egges",
    "good": "eggs",
    "why": "egg кончается на g — просто *-s*."
   }
  ],
  "remember": "Смотри на *конец* слова: sandwi{p:ch} → sandwich{o:es}. А {p:ch}air и {p:ch}ip начинаются с ch — им просто {o:-s}: chair{o:s}, chip{o:s}.",
  "examples": [
   {
    "en": "I like sandwiches!",
    "ru": "Я люблю бутерброды!"
   },
   {
    "en": "I've got two sandwiches.",
    "ru": "У меня два бутерброда."
   },
   {
    "en": "I like apples and bananas.",
    "ru": "Я люблю яблоки и бананы."
   },
   {
    "en": "I don't like eggs.",
    "ru": "Я не люблю яйца."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "-s или -es?",
   "say": "Выбери, что добавить к слову.",
   "hint": "Смотри на *конец* слова: *ch* → *-es* (sandwich*es*). Другие слова → просто *-s*.",
   "items": [
    {
     "q": "I like sandwich___!",
     "opts": [
      {
       "t": "-es",
       "fill": "es",
       "ok": true,
       "why": "*sandwich* кончается на *ch* → *-es*: sandwiches."
      },
      {
       "t": "-s",
       "fill": "s",
       "why": "*sandwich* кончается на *ch*. Просто -s тут не годится — нужно *-es*: sandwiches."
      }
     ],
     "retry": {
      "q": "I've got two sandwich___.",
      "opts": [
       {
        "t": "-es",
        "fill": "es",
        "ok": true,
        "why": "*sandwich* кончается на *ch* → *-es*: sandwiches."
       },
       {
        "t": "-s",
        "fill": "s",
        "why": "*sandwich* кончается на *ch*. Просто -s тут не годится — нужно *-es*: sandwiches."
       }
      ]
     }
    },
    {
     "q": "I like burger___!",
     "opts": [
      {
       "t": "-es",
       "fill": "es",
       "why": "*-es* — только когда слово кончается на ch. *burger* кончается на *r* — просто -s: burgers."
      },
      {
       "t": "-s",
       "fill": "s",
       "ok": true,
       "why": "*burger* кончается на *r* — просто *-s*: burgers."
      }
     ],
     "retry": {
      "q": "I like banana___!",
      "opts": [
       {
        "t": "-es",
        "fill": "es",
        "why": "*-es* — только когда слово кончается на ch. *banana* кончается на *a* — просто -s: bananas."
       },
       {
        "t": "-s",
        "fill": "s",
        "ok": true,
        "why": "*banana* кончается на *a* — просто *-s*: bananas."
       }
      ]
     }
    },
    {
     "q": "Look! Two red chair___!",
     "opts": [
      {
       "t": "-es",
       "fill": "es",
       "why": "*-es* — только когда слово кончается на ch. *chair* кончается на *r* — просто -s: chairs. *ch* тут в начале слова, а смотрим на конец."
      },
      {
       "t": "-s",
       "fill": "s",
       "ok": true,
       "why": "*chair* кончается на *r* — просто *-s*: chairs. *ch* тут в начале слова, а смотрим на конец."
      }
     ],
     "retry": {
      "q": "I like chip___!",
      "opts": [
       {
        "t": "-es",
        "fill": "es",
        "why": "*-es* — только когда слово кончается на ch. *chip* кончается на *p* — просто -s: chips. *ch* тут в начале слова, а смотрим на конец."
       },
       {
        "t": "-s",
        "fill": "s",
        "ok": true,
        "why": "*chip* кончается на *p* — просто *-s*: chips. *ch* тут в начале слова, а смотрим на конец."
       }
      ]
     }
    },
    {
     "q": "I don't like egg___.",
     "opts": [
      {
       "t": "-es",
       "fill": "es",
       "why": "*-es* — только когда слово кончается на ch. *egg* кончается на *g* — просто -s: eggs."
      },
      {
       "t": "-s",
       "fill": "s",
       "ok": true,
       "why": "*egg* кончается на *g* — просто *-s*: eggs."
      }
     ],
     "retry": {
      "q": "I've got two apple___.",
      "opts": [
       {
        "t": "-es",
        "fill": "es",
        "why": "*-es* — только когда слово кончается на ch. *apple* кончается на *e* — просто -s: apples."
       },
       {
        "t": "-s",
        "fill": "s",
        "ok": true,
        "why": "*apple* кончается на *e* — просто *-s*: apples."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Пикник с Нэнни Шайн",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Смотри на *конец* слова: *ch* → *-es* (sandwich*es*). Другие слова → просто *-s*.",
   "items": [
    {
     "names": [
      "Nanny Shine",
      "Larry"
     ],
     "scene": "Ларри собирает корзинку для пикника. Нэнни Шайн смотрит, что в ней.",
     "lines": [
      {
       "who": 0,
       "t": "Hello, Larry! What have you got?"
      },
      {
       "who": 1,
       "t": "I've got four ___!",
       "opts": [
        {
         "t": "sandwiches",
         "ok": true,
         "why": "*sandwich* кончается на *ch* → *-es*: sandwiches."
        },
        {
         "t": "sandwichs",
         "why": "После *ch* добавляем не -s, а *-es*: sandwich*es*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yummy! And I've got two ___.",
       "opts": [
        {
         "t": "apples",
         "ok": true,
         "why": "Яблок два — это много. *apple* кончается на *e* — просто *-s*: apples."
        },
        {
         "t": "applees",
         "why": "*-es* — только когда слово кончается на ch. *apple* — просто *-s*: apples."
        }
       ]
      },
      {
       "who": 1,
       "t": "I've got ___ too!",
       "opts": [
        {
         "t": "bananas",
         "ok": true,
         "why": "*banana* кончается на *a* — просто *-s*: bananas."
        },
        {
         "t": "bananaes",
         "why": "*-es* — только когда слово кончается на ch. *banana* — просто *-s*: bananas."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! Where are the ___?",
       "opts": [
        {
         "t": "sandwiches",
         "ok": true,
         "why": "Стоит *are* — значит, бутербродов много: sandwich*es*."
        },
        {
         "t": "sandwich",
         "why": "Стоит *are* — значит, бутербродов много. Нужно sandwich*es*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Chuckles! Funny Chuckles!"
      }
     ],
     "why": "Слово кончается на *ch* → *-es*: sandwiches. Другие слова → просто *-s*: apples, bananas.",
     "retry": {
      "names": [
       "Grandpa",
       "Lulu"
      ],
      "scene": "Лулу и дедушка устраивают праздник для игрушек.",
      "lines": [
       {
        "who": 0,
        "t": "Lulu, what have you got?"
       },
       {
        "who": 1,
        "t": "Look, Grandpa! I've got three ___.",
        "opts": [
         {
          "t": "dolls",
          "ok": true,
          "why": "*doll* кончается на *l* — просто *-s*: dolls."
         },
         {
          "t": "dolles",
          "why": "*-es* — только когда слово кончается на ch. *doll* — просто *-s*: dolls."
         }
        ]
       },
       {
        "who": 0,
        "t": "Very nice! And I've got two ___ for them.",
        "opts": [
         {
          "t": "sandwiches",
          "ok": true,
          "why": "*sandwich* кончается на *ch* → *-es*: sandwiches."
         },
         {
          "t": "sandwichs",
          "why": "После *ch* добавляем не -s, а *-es*: sandwich*es*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yummy! And two red ___ for the table!",
        "opts": [
         {
          "t": "chairs",
          "ok": true,
          "why": "*chair* кончается на *r* — просто *-s*: chairs. ch тут в начале, а смотрим на конец."
         },
         {
          "t": "chaires",
          "why": "Смотрим на *конец* слова: chair кончается на r — просто *-s*: chairs."
         }
        ]
       },
       {
        "who": 0,
        "t": "Where are the ___?",
        "opts": [
         {
          "t": "sandwiches",
          "ok": true,
          "why": "Стоит *are* — значит, бутербродов много: sandwich*es*."
         },
         {
          "t": "sandwich",
          "why": "Стоит *are* — значит, бутербродов много. Нужно sandwich*es*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Oh no! Chuckles!"
       }
      ],
      "why": "Слово кончается на *ch* → *-es*: sandwiches. Другие слова → просто *-s*: dolls, chairs."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Один или много?",
   "say": "Разложи слова: один предмет или много?",
   "hint": "Посмотри на конец слова: есть *-s* или *-es* — предметов много. Нет — один.",
   "items": [
    {
     "cols": [
      "Один",
      "Много"
     ],
     "why": "Много — на конце *-s* или *-es*: apples, sandwiches. Один — без окончания: apple, sandwich.",
     "cards": [
      {
       "t": "sandwich",
       "c": 0,
       "why": "*sandwich* — без окончания, это один предмет."
      },
      {
       "t": "sandwiches",
       "c": 1,
       "why": "*sandwiches* — на конце *-es*, значит, предметов много."
      },
      {
       "t": "apple",
       "c": 0,
       "why": "*apple* — без окончания, это один предмет."
      },
      {
       "t": "eggs",
       "c": 1,
       "why": "*eggs* — на конце *-s*, значит, предметов много."
      },
      {
       "t": "burger",
       "c": 0,
       "why": "*burger* — без окончания, это один предмет."
      },
      {
       "t": "chips",
       "c": 1,
       "why": "*chips* — на конце *-s*, значит, предметов много."
      }
     ],
     "retry": {
      "cols": [
       "Один",
       "Много"
      ],
      "why": "Много — на конце *-s* или *-es*: apples, sandwiches. Один — без окончания: apple, sandwich.",
      "cards": [
       {
        "t": "sandwiches",
        "c": 1,
        "why": "*sandwiches* — на конце *-es*, значит, предметов много."
       },
       {
        "t": "egg",
        "c": 0,
        "why": "*egg* — без окончания, это один предмет."
       },
       {
        "t": "bananas",
        "c": 1,
        "why": "*bananas* — на конце *-s*, значит, предметов много."
       },
       {
        "t": "chip",
        "c": 0,
        "why": "*chip* — без окончания, это один предмет."
       },
       {
        "t": "burgers",
        "c": 1,
        "why": "*burgers* — на конце *-s*, значит, предметов много."
       },
       {
        "t": "banana",
        "c": 0,
        "why": "*banana* — без окончания, это один предмет."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди «много»",
   "hint": "Много — у слова на конце *-s* или *-es*. Но likes — это не предметы, а «любит».",
   "items": [
    {
     "task": "Нажми на все слова, где предметов *много*.",
     "text": "I've got two sandwiches and an apple. Lulu likes bananas and chips!",
     "ok": [
      3,
      9,
      11
     ],
     "notes": {
      "3": "sandwich + *es* — после ch. Бутербродов два.",
      "9": "banana + *s* — бананов много.",
      "11": "chip + *s* — картошки фри много.",
      "6": "*an apple* — одно яблоко. Много было бы apples.",
      "8": "*likes* — это не предметы, а «любит»."
     },
     "why": "Много: sandwich*es*, banana*s*, chip*s*. Одно: an apple. likes — не предмет, а «любит».",
     "retry": {
      "task": "Нажми на все слова, где предметов *много*.",
      "text": "Larry likes burgers and eggs. I've got a banana and three sandwiches!",
      "ok": [
       2,
       4,
       11
      ],
      "notes": {
       "2": "burger + *s* — бургеров много.",
       "4": "egg + *s* — яиц много.",
       "11": "sandwich + *es* — после ch. Бутербродов три.",
       "8": "*a banana* — один банан. Много было бы bananas.",
       "1": "*likes* — это не предметы, а «любит»."
      },
      "why": "Много: burger*s*, egg*s*, sandwich*es*. Один: a banana. likes — не предмет, а «любит»."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Смотри на *конец* слова: *ch* → *-es* (sandwich*es*). Другие слова → просто *-s*.",
   "items": [
    {
     "s": "I've got three sandwichs.",
     "bad": 3,
     "fix": [
      "sandwiches"
     ],
     "opts": [
      "sandwiches",
      "sandwich"
     ],
     "why": "*sandwich* кончается на *ch* → *-es*: sandwiches.",
     "wrong": [
      {
       "a": [
        "sandwich"
       ],
       "why": "Бутербродов три — это много. Нужно sandwich*es*."
      }
     ],
     "pick": {
      "2": "Число стоит правильно. Ошибка в слове, которое называет предметы."
     },
     "retry": {
      "s": "Look! Two sandwichs!",
      "bad": 2,
      "fix": [
       "sandwiches"
      ],
      "opts": [
       "sandwiches",
       "sandwich"
      ],
      "why": "*sandwich* кончается на *ch* → *-es*: sandwiches.",
      "wrong": [
       {
        "a": [
         "sandwich"
        ],
        "why": "Бутербродов два — это много. Нужно sandwich*es*."
       }
      ],
      "pick": {
       "1": "Число стоит правильно. Ошибка в слове, которое называет предметы."
      }
     }
    },
    {
     "s": "I like chipes!",
     "bad": 2,
     "fix": [
      "chips"
     ],
     "opts": [
      "chips",
      "chip"
     ],
     "why": "*chip* кончается на *p* — просто *-s*: chips. ch тут в начале, а смотрим на конец.",
     "wrong": [
      {
       "a": [
        "chip"
       ],
       "why": "Любим картошку фри вообще — нужно слово «много»: chip*s*."
      }
     ],
     "retry": {
      "s": "Look! Two red chaires!",
      "bad": 3,
      "fix": [
       "chairs"
      ],
      "opts": [
       "chairs",
       "chair"
      ],
      "why": "*chair* кончается на *r* — просто *-s*: chairs. ch тут в начале, а смотрим на конец.",
      "wrong": [
       {
        "a": [
         "chair"
        ],
        "why": "Стульев два — это много. Нужно chair*s*."
       }
      ],
      "pick": {
       "1": "Число стоит правильно. Ошибка в слове, которое называет предметы."
      }
     }
    },
    {
     "s": "I've got two apple.",
     "bad": 3,
     "fix": [
      "apples"
     ],
     "opts": [
      "apples",
      "applees"
     ],
     "why": "Яблок два — это много: apple*s*. *apple* кончается на e — просто -s.",
     "wrong": [
      {
       "a": [
        "applees"
       ],
       "why": "*-es* — только когда слово кончается на ch. *apple* — просто *-s*: apples."
      }
     ],
     "pick": {
      "2": "Число стоит правильно. Ошибка в слове, которое называет предметы."
     },
     "retry": {
      "s": "Look! Three egg!",
      "bad": 2,
      "fix": [
       "eggs"
      ],
      "opts": [
       "eggs",
       "egges"
      ],
      "why": "Яиц три — это много: egg*s*. *egg* кончается на g — просто -s.",
      "wrong": [
       {
        "a": [
         "egges"
        ],
        "why": "*-es* — только когда слово кончается на ch. *egg* — просто *-s*: eggs."
       }
      ],
      "pick": {
       "1": "Число стоит правильно. Ошибка в слове, которое называет предметы."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Смотри на *конец* слова: *ch* → *-es* (sandwich*es*). Другие слова → просто *-s*.",
   "items": [
    {
     "q": "В трёх словах на конце просто *-s*, а в одном — *-es*. Найди его.",
     "cards": [
      {
       "t": "apples",
       "why": "apple кончается на *e* → apples, просто -s."
      },
      {
       "t": "eggs",
       "why": "egg кончается на *g* → eggs, просто -s."
      },
      {
       "t": "sandwiches",
       "ok": true,
       "why": "sandwich кончается на *ch* → sandwich*es*. Только тут -es."
      },
      {
       "t": "burgers",
       "why": "burger кончается на *r* → burgers, просто -s."
      }
     ],
     "why": "*-es* — после ch: sandwiches. Остальные слова — просто *-s*: apples, eggs, burgers.",
     "retry": {
      "q": "В трёх словах на конце просто *-s*, а в одном — *-es*. Найди его.",
      "cards": [
       {
        "t": "bananas",
        "why": "banana кончается на *a* → bananas, просто -s."
       },
       {
        "t": "chips",
        "why": "chip кончается на *p* → chips, просто -s. ch тут в начале."
       },
       {
        "t": "chairs",
        "why": "chair кончается на *r* → chairs, просто -s. ch тут в начале."
       },
       {
        "t": "sandwiches",
        "ok": true,
        "why": "sandwich кончается на *ch* → sandwich*es*. Только тут -es."
       }
      ],
      "why": "*-es* — когда ch на конце: sandwiches. chips и chairs начинаются с ch — им просто *-s*."
     }
    },
    {
     "q": "Три слова написаны правильно, а одно — с ошибкой. Найди его.",
     "cards": [
      {
       "t": "sandwiches",
       "why": "sandwich кончается на *ch* → sandwiches. Верно."
      },
      {
       "t": "burgers",
       "why": "burger кончается на *r* → burgers. Верно."
      },
      {
       "t": "egges",
       "ok": true,
       "why": "egg кончается на *g* — тут просто *-s*: eggs. -es здесь лишнее."
      },
      {
       "t": "chairs",
       "why": "chair кончается на *r* → chairs. Верно."
      }
     ],
     "why": "*-es* — только когда слово кончается на ch. После других букв — просто *-s*: eggs.",
     "retry": {
      "q": "Три слова написаны правильно, а одно — с ошибкой. Найди его.",
      "cards": [
       {
        "t": "chips",
        "why": "chip кончается на *p* → chips. Верно."
       },
       {
        "t": "sandwichs",
        "ok": true,
        "why": "sandwich кончается на *ch* — нужно *-es*: sandwiches."
       },
       {
        "t": "apples",
        "why": "apple кончается на *e* → apples. Верно."
       },
       {
        "t": "bananas",
        "why": "banana кончается на *a* → bananas. Верно."
       }
      ],
      "why": "Слово кончается на *ch* → *-es*: sandwiches."
     }
    }
   ]
  }
 ]
};
