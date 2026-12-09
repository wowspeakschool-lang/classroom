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
  "rule": "Когда предметов *много*, обычно добавляем *-s*: cats, dolls.\nНо если слово кончается на *s, ss, sh, ch* или *x*, добавляем *-es*: bus — buses, box — boxes. С -es такое слово легче сказать: «бас-из», «бокс-из».\nИ запомни два слова на *o*: tomato — tomatoes, potato — potatoes.",
  "table": {
   "head": [
    "Конец слова",
    "Один",
    "Много"
   ],
   "rows": [
    [
     "s",
     "a bus",
     "bus*es*"
    ],
    [
     "ss",
     "a dress",
     "dress*es*"
    ],
    [
     "sh",
     "a brush",
     "brush*es*"
    ],
    [
     "ch",
     "a sandwich",
     "sandwich*es*"
    ],
    [
     "x",
     "a box",
     "box*es*"
    ],
    [
     "o (запомни)",
     "a tomato",
     "tomato*es*"
    ]
   ]
  },
  "note": "Остальные слова — просто *-s*: cat — cats, doll — dolls.",
  "examples": [
   {
    "en": "I've got two toy buses.",
    "ru": "У меня два игрушечных автобуса."
   },
   {
    "en": "Lulu has got three dresses.",
    "ru": "У Лулу три платья."
   },
   {
    "en": "I like sandwiches!",
    "ru": "Я люблю бутерброды!"
   },
   {
    "en": "Mum has got five tomatoes.",
    "ru": "У мамы пять помидоров."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "-s или -es?",
   "say": "Выбери, что добавить к слову.",
   "hint": "Посмотри на конец слова: *s, ss, sh, ch, x* → *-es*. И запомни: tomato*es*, potato*es*. Другие слова → просто *-s*.",
   "items": [
    {
     "q": "Look! Two bus___!",
     "opts": [
      {
       "t": "-es",
       "fill": "es",
       "ok": true,
       "why": "*bus* кончается на *s* → *-es*: buses."
      },
      {
       "t": "-s",
       "fill": "s",
       "why": "*bus* кончается на *s*. Просто -s тут не годится — нужно *-es*: buses."
      }
     ],
     "retry": {
      "q": "Lulu has got two dress___.",
      "opts": [
       {
        "t": "-es",
        "fill": "es",
        "ok": true,
        "why": "*dress* кончается на *ss* → *-es*: dresses."
       },
       {
        "t": "-s",
        "fill": "s",
        "why": "*dress* кончается на *ss*. Просто -s тут не годится — нужно *-es*: dresses."
       }
      ]
     }
    },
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
      "q": "Chuckles likes peach___!",
      "opts": [
       {
        "t": "-es",
        "fill": "es",
        "ok": true,
        "why": "*peach* кончается на *ch* → *-es*: peaches."
       },
       {
        "t": "-s",
        "fill": "s",
        "why": "*peach* кончается на *ch*. Просто -s тут не годится — нужно *-es*: peaches."
       }
      ]
     }
    },
    {
     "q": "Mum has got four tomato___.",
     "opts": [
      {
       "t": "-es",
       "fill": "es",
       "ok": true,
       "why": "Запомни: tomato — *tomatoes*, с -es."
      },
      {
       "t": "-s",
       "fill": "s",
       "why": "Просто -s тут не годится. Запомни: tomato — *tomatoes*, с -es."
      }
     ],
     "retry": {
      "q": "Grandma has got six potato___.",
      "opts": [
       {
        "t": "-es",
        "fill": "es",
        "ok": true,
        "why": "Запомни: potato — *potatoes*, с -es."
       },
       {
        "t": "-s",
        "fill": "s",
        "why": "Просто -s тут не годится. Запомни: potato — *potatoes*, с -es."
       }
      ]
     }
    },
    {
     "q": "Larry has got three car___.",
     "opts": [
      {
       "t": "-es",
       "fill": "es",
       "why": "*-es* — только после s, ss, sh, ch, x, o. *car* кончается на *r* — просто -s: cars."
      },
      {
       "t": "-s",
       "fill": "s",
       "ok": true,
       "why": "*car* кончается на *r* — это обычное слово, просто *-s*: cars."
      }
     ],
     "retry": {
      "q": "I've got five doll___.",
      "opts": [
       {
        "t": "-es",
        "fill": "es",
        "why": "*-es* — только после s, ss, sh, ch, x, o. *doll* кончается на *l* — просто -s: dolls."
       },
       {
        "t": "-s",
        "fill": "s",
        "ok": true,
        "why": "*doll* кончается на *l* — это обычное слово, просто *-s*: dolls."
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
   "hint": "Посмотри на конец слова: *s, ss, sh, ch, x* → *-es*. И запомни: tomato*es*, potato*es*. Другие слова → просто *-s*.",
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
         "t": "peaches",
         "ok": true,
         "why": "*peach* кончается на *ch* → *-es*: peaches."
        },
        {
         "t": "peachs",
         "why": "После *ch* добавляем не -s, а *-es*: peach*es*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Look! Chuckles has got three ___!",
       "opts": [
        {
         "t": "tomatoes",
         "ok": true,
         "why": "Запомни: tomato — *tomatoes*, с -es."
        },
        {
         "t": "tomatos",
         "why": "Запомни: tomato — *tomatoes*, с -es."
        }
       ]
      },
      {
       "who": 0,
       "t": "Funny monkey! And where are the ___?",
       "opts": [
        {
         "t": "glasses",
         "ok": true,
         "why": "*are* — значит, стаканов много. *glass* кончается на *ss* → *-es*: glasses."
        },
        {
         "t": "glass",
         "why": "Стоит *are* — значит, стаканов много. Нужно glass*es*."
        }
       ]
      },
      {
       "who": 1,
       "t": "They're in the box!"
      }
     ],
     "why": "После *ch, ss* (и ещё *s, sh, x*) добавляем *-es*: sandwiches, peaches, glasses. И запомни: tomatoes.",
     "retry": {
      "names": [
       "Grandpa",
       "Lulu"
      ],
      "scene": "Лулу показывает дедушке свои игрушки.",
      "lines": [
       {
        "who": 0,
        "t": "Lulu, what's in the toy box?"
       },
       {
        "who": 1,
        "t": "Look, Grandpa! I've got three toy ___.",
        "opts": [
         {
          "t": "buses",
          "ok": true,
          "why": "*bus* кончается на *s* → *-es*: buses."
         },
         {
          "t": "bus",
          "why": "Автобусов три — это много. *bus* кончается на *s* → нужно bus*es*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Very nice! And I've got two ___ for your dolls.",
        "opts": [
         {
          "t": "dresses",
          "ok": true,
          "why": "*dress* кончается на *ss* → *-es*: dresses."
         },
         {
          "t": "dress",
          "why": "Платьев два — это много. *dress* кончается на *ss* → нужно dress*es*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Thank you! And Chuckles has got four ___!",
        "opts": [
         {
          "t": "watches",
          "ok": true,
          "why": "*watch* кончается на *ch* → *-es*: watches."
         },
         {
          "t": "watchs",
          "why": "После *ch* добавляем не -s, а *-es*: watch*es*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Four watches? Funny monkey!"
       }
      ],
      "why": "После *s, ss, ch* (и ещё *sh, x*) добавляем *-es*: buses, dresses, watches."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Разложи слова",
   "say": "Что добавим, когда предметов много: -s или -es?",
   "hint": "Посмотри на конец слова: *s, ss, sh, ch, x* → *-es*. И запомни: tomato*es*, potato*es*. Другие слова → просто *-s*.",
   "items": [
    {
     "cols": [
      "+ *-s*",
      "+ *-es*"
     ],
     "why": "Слово кончается на *s, ss, sh, ch, x* → *-es*. И ещё tomato → *tomatoes*. Остальные слова → просто *-s*.",
     "cards": [
      {
       "t": "cat",
       "c": 0,
       "why": "*cat* кончается на *t* → cats."
      },
      {
       "t": "box",
       "c": 1,
       "why": "*box* кончается на *x* → boxes."
      },
      {
       "t": "doll",
       "c": 0,
       "why": "*doll* кончается на *l* → dolls."
      },
      {
       "t": "bus",
       "c": 1,
       "why": "*bus* кончается на *s* → buses."
      },
      {
       "t": "ball",
       "c": 0,
       "why": "*ball* кончается на *l* → balls."
      },
      {
       "t": "sandwich",
       "c": 1,
       "why": "*sandwich* кончается на *ch* → sandwiches."
      },
      {
       "t": "apple",
       "c": 0,
       "why": "*apple* кончается на *e* → apples."
      },
      {
       "t": "dress",
       "c": 1,
       "why": "*dress* кончается на *ss* → dresses."
      }
     ],
     "retry": {
      "cols": [
       "+ *-s*",
       "+ *-es*"
      ],
      "why": "Слово кончается на *s, ss, sh, ch, x* → *-es*. И ещё tomato → *tomatoes*. Остальные слова → просто *-s*.",
      "cards": [
       {
        "t": "dog",
        "c": 0,
        "why": "*dog* кончается на *g* → dogs."
       },
       {
        "t": "fox",
        "c": 1,
        "why": "*fox* кончается на *x* → foxes."
       },
       {
        "t": "car",
        "c": 0,
        "why": "*car* кончается на *r* → cars."
       },
       {
        "t": "brush",
        "c": 1,
        "why": "*brush* кончается на *sh* → brushes."
       },
       {
        "t": "cake",
        "c": 0,
        "why": "*cake* кончается на *e* → cakes."
       },
       {
        "t": "watch",
        "c": 1,
        "why": "*watch* кончается на *ch* → watches."
       },
       {
        "t": "egg",
        "c": 0,
        "why": "*egg* кончается на *g* → eggs."
       },
       {
        "t": "tomato",
        "c": 1,
        "why": "tomato — запоминаем: *tomatoes*, с -es."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди -es",
   "hint": "-es бывает после *s, ss, sh, ch, x* и ещё в двух словах на o — вспомни памятку. Проверь, на что кончалось слово до окончания.",
   "items": [
    {
     "task": "Нажми на все слова-предметы, к которым добавили *-es*.",
     "text": "Lulu has got two dresses and three dolls. Larry has got four boxes. Chuckles has got peaches and bananas!",
     "ok": [
      4,
      12,
      16
     ],
     "notes": {
      "4": "dress + *es* — после ss.",
      "12": "box + *es* — после x.",
      "16": "peach + *es* — после ch.",
      "7": "doll + *s* — тут просто -s: doll кончается на l.",
      "18": "banana + *s* — тут просто -s: banana кончается на a.",
      "13": "Chuckles — это имя обезьянки, а не много предметов."
     },
     "why": "*-es* добавляем после *s, ss, sh, ch, x*: dresses, boxes, peaches. К другим словам — просто *-s*: dolls, bananas.",
     "retry": {
      "task": "Нажми на все слова-предметы, к которым добавили *-es*.",
      "text": "Mum has got six tomatoes and two cakes. Grandpa has got three watches. Larry likes sandwiches!",
      "ok": [
       4,
       12,
       15
      ],
      "notes": {
       "4": "tomato + *es* — это слово запоминаем: tomatoes.",
       "12": "watch + *es* — после ch.",
       "15": "sandwich + *es* — после ch.",
       "7": "cake + *s* — тут просто -s: cake кончается на e.",
       "14": "likes — это не предмет, а «любит». И -es тут нет: like + s."
      },
      "why": "*-es* добавляем после *s, ss, sh, ch, x*: watches, sandwiches. И запомни: tomatoes. К другим словам — просто *-s*: cakes."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Посмотри на конец слова: *s, ss, sh, ch, x* → *-es*. И запомни: tomato*es*, potato*es*. Другие слова → просто *-s*.",
   "items": [
    {
     "s": "I've got three boxs.",
     "bad": 3,
     "fix": [
      "boxes"
     ],
     "opts": [
      "boxes",
      "box"
     ],
     "why": "*box* кончается на *x* → *-es*: boxes.",
     "wrong": [
      {
       "a": [
        "box"
       ],
       "why": "Коробок три — это много. Нужно box*es*."
      }
     ],
     "pick": {
      "2": "Число стоит правильно. Ошибка в слове, которое называет предметы."
     },
     "retry": {
      "s": "Look! Two foxs!",
      "bad": 2,
      "fix": [
       "foxes"
      ],
      "opts": [
       "foxes",
       "fox"
      ],
      "why": "*fox* кончается на *x* → *-es*: foxes.",
      "wrong": [
       {
        "a": [
         "fox"
        ],
        "why": "Лис две — это много. Нужно fox*es*."
       }
      ],
      "pick": {
       "1": "Число стоит правильно. Ошибка в слове, которое называет предметы."
      }
     }
    },
    {
     "s": "Mum has got five tomatos.",
     "bad": 4,
     "fix": [
      "tomatoes"
     ],
     "opts": [
      "tomatoes",
      "tomato"
     ],
     "why": "Запомни: tomato — *tomatoes*, с -es.",
     "wrong": [
      {
       "a": [
        "tomato"
       ],
       "why": "Помидоров пять — это много. Нужно tomato*es*."
      }
     ],
     "pick": {
      "3": "Число стоит правильно. Ошибка в слове, которое называет предметы."
     },
     "retry": {
      "s": "Grandma has got four potatos.",
      "bad": 4,
      "fix": [
       "potatoes"
      ],
      "opts": [
       "potatoes",
       "potato"
      ],
      "why": "Запомни: potato — *potatoes*, с -es.",
      "wrong": [
       {
        "a": [
         "potato"
        ],
        "why": "Картофелин четыре — это много. Нужно potato*es*."
       }
      ],
      "pick": {
       "3": "Число стоит правильно. Ошибка в слове, которое называет предметы."
      }
     }
    },
    {
     "s": "Nanny Shine has got two brushs.",
     "bad": 5,
     "fix": [
      "brushes"
     ],
     "opts": [
      "brushes",
      "brush"
     ],
     "why": "*brush* кончается на *sh* → *-es*: brushes.",
     "wrong": [
      {
       "a": [
        "brush"
       ],
       "why": "Щёток две — это много. Нужно brush*es*."
      }
     ],
     "pick": {
      "4": "Число стоит правильно. Ошибка в слове, которое называет предметы."
     },
     "retry": {
      "s": "Lulu has got two dresss.",
      "bad": 4,
      "fix": [
       "dresses"
      ],
      "opts": [
       "dresses",
       "dress"
      ],
      "why": "*dress* кончается на *ss* → *-es*: dresses.",
      "wrong": [
       {
        "a": [
         "dress"
        ],
        "why": "Платьев два — это много. Нужно dress*es*."
       }
      ],
      "pick": {
       "3": "Число стоит правильно. Ошибка в слове, которое называет предметы."
      }
     }
    },
    {
     "s": "Chuckles likes peachs.",
     "bad": 2,
     "fix": [
      "peaches"
     ],
     "opts": [
      "peaches",
      "peach"
     ],
     "why": "*peach* кончается на *ch* → *-es*: peaches.",
     "wrong": [
      {
       "a": [
        "peach"
       ],
       "why": "Любит персики вообще — нужно слово «много»: peach*es*."
      }
     ],
     "retry": {
      "s": "I like sandwichs.",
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
        "why": "Любим бутерброды вообще — нужно слово «много»: sandwich*es*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Посмотри на конец слова: *s, ss, sh, ch, x* → *-es*. И запомни: tomato*es*, potato*es*. Другие слова → просто *-s*.",
   "items": [
    {
     "q": "В трёх словах в конце *-es*, а в одном — просто *-s*. Найди его.",
     "cards": [
      {
       "t": "boxes",
       "why": "box кончается на *x* → boxes, с -es."
      },
      {
       "t": "buses",
       "why": "bus кончается на *s* → buses, с -es."
      },
      {
       "t": "dolls",
       "ok": true,
       "why": "doll кончается на *l* — тут просто *-s*: dolls. А в остальных словах -es."
      },
      {
       "t": "peaches",
       "why": "peach кончается на *ch* → peaches, с -es."
      }
     ],
     "why": "*-es* — после s, ss, sh, ch, x: boxes, buses, peaches. doll кончается на l — dolls.",
     "retry": {
      "q": "В трёх словах в конце *-es*, а в одном — просто *-s*. Найди его.",
      "cards": [
       {
        "t": "brushes",
        "why": "brush кончается на *sh* → brushes, с -es."
       },
       {
        "t": "foxes",
        "why": "fox кончается на *x* → foxes, с -es."
       },
       {
        "t": "cars",
        "ok": true,
        "why": "car кончается на *r* — тут просто *-s*: cars. А в остальных словах -es."
       },
       {
        "t": "potatoes",
        "why": "potato — запоминаем: potatoes, с -es."
       }
      ],
      "why": "*-es* — после s, ss, sh, ch, x: brushes, foxes. И запомни: potatoes. car кончается на r — cars."
     }
    },
    {
     "q": "Три слова написаны правильно, а одно — с ошибкой. Найди его.",
     "cards": [
      {
       "t": "watches",
       "why": "watch кончается на *ch* → watches. Верно."
      },
      {
       "t": "tomatoes",
       "why": "tomato — tomatoes, это слово запоминаем. Верно."
      },
      {
       "t": "balles",
       "ok": true,
       "why": "ball кончается на *l* — тут просто *-s*: balls. -es здесь лишнее."
      },
      {
       "t": "glasses",
       "why": "glass кончается на *ss* → glasses. Верно."
      }
     ],
     "why": "*-es* — только после s, ss, sh, ch, x, o. После других букв — просто *-s*: balls.",
     "retry": {
      "q": "Три слова написаны правильно, а одно — с ошибкой. Найди его.",
      "cards": [
       {
        "t": "buses",
        "why": "bus кончается на *s* → buses. Верно."
       },
       {
        "t": "egges",
        "ok": true,
        "why": "egg кончается на *g* — тут просто *-s*: eggs. -es здесь лишнее."
       },
       {
        "t": "boxes",
        "why": "box кончается на *x* → boxes. Верно."
       },
       {
        "t": "sandwiches",
        "why": "sandwich кончается на *ch* → sandwiches. Верно."
       }
      ],
      "why": "*-es* — только после s, ss, sh, ch, x, o. После других букв — просто *-s*: eggs."
     }
    }
   ]
  }
 ]
};
