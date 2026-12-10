/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-superlatives",
 "grade": 4,
 "group": "7-9",
 "module": "Module 7 · Days to remember",
 "topic": "Comparatives & Superlatives",
 "title": "the tallest, the biggest: самый-самый",
 "memo": {
  "rule": "Когда кто-то *самый-самый* (из трёх и больше), говорим {b:the} + слово + {o:est}: tall → {b:the} tall{o:est} — самый высокий.",
  "table": {
   "head": [
    "",
    "Слово",
    "Самый …"
   ],
   "rows": [
    [
     "Просто\n+ est",
     "tall\nвысокий",
     "{b:the} tall{o:est}\nсамый высокий"
    ],
    [
     "На -e:\n+ st",
     "nice\nмилый",
     "{b:the} nic{o:est}\nсамый милый"
    ],
    [
     "Удвой\nбукву",
     "big\nбольшой",
     "{b:the} big{p:g}{o:est}\nсамый большой"
    ],
    [
     "y → i",
     "happy\nсчастливый",
     "{b:the} happ{p:i}{o:est}\nсамый счастливый"
    ]
   ]
  },
  "tables": [
   {
    "title": "«Из всех» или «в …»?",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{p:of} all\nиз всех",
      "Larry is the tallest {p:of} all.\nЛарри самый высокий из всех."
     ],
     [
      "{p:in} + где\nin the class\nin the zoo",
      "Tom is the fastest {p:in} the class.\nТом самый быстрый в классе."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Tom is tallest boy in the class.",
    "good": "Tom is the tallest boy in the class.",
    "why": "Перед «самым» всегда *the*."
   },
   {
    "bad": "the bigest",
    "good": "the biggest",
    "why": "big — короткое слово: буква *g* удваивается."
   },
   {
    "bad": "the tallest from all",
    "good": "the tallest of all",
    "why": "«Из всех» — *of* all, не from."
   }
  ],
  "remember": "Самый = {b:the} … {o:est}. Не забудь *the*!",
  "note": "Сравниваем двоих — taller than (выше, чем). Троих и больше — the tallest (самый высокий).",
  "examples": [
   {
    "en": "The giraffe is the tallest animal in the zoo.",
    "ru": "Жираф — самое высокое животное в зоопарке."
   },
   {
    "en": "Tom is the oldest of all.",
    "ru": "Том самый старший из всех."
   },
   {
    "en": "Kate is the nicest girl in the class.",
    "ru": "Кейт — самая милая девочка в классе."
   },
   {
    "en": "The hippo is the biggest of all.",
    "ru": "Бегемот самый большой из всех."
   },
   {
    "en": "Monkeys are the funniest animals in the zoo.",
    "ru": "Обезьянки — самые смешные животные в зоопарке."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Как написать «самый»?",
   "say": "Разложи слова по столбикам: что с ними происходит, когда добавляем -est?",
   "hint": "Короткое слово на «гласная + согласная» (b*i*g) — буква удваивается. На *-y* — y меняется на *i*. Остальным просто *+ est*.",
   "items": [
    {
     "cols": [
      "просто *+ est*",
      "*удвой* букву",
      "*y → i* + est"
     ],
     "why": "tall → the tallest, fast → the fastest. big → the biggest, fat → the fattest. happy → the happiest, funny → the funniest.",
     "cards": [
      {
       "t": "tall",
       "c": 0,
       "why": "tall → the *tallest*: просто + est."
      },
      {
       "t": "big",
       "c": 1,
       "why": "big → the *biggest*: короткое слово, буква *g* удваивается."
      },
      {
       "t": "happy",
       "c": 2,
       "why": "happy → the *happiest*: y меняется на *i*."
      },
      {
       "t": "fast",
       "c": 0,
       "why": "fast → the *fastest*: просто + est."
      },
      {
       "t": "fat",
       "c": 1,
       "why": "fat → the *fattest*: короткое слово, буква *t* удваивается."
      },
      {
       "t": "funny",
       "c": 2,
       "why": "funny → the *funniest*: y меняется на *i*."
      }
     ],
     "retry": {
      "cols": [
       "просто *+ est*",
       "*удвой* букву",
       "*y → i* + est"
      ],
      "why": "small → the smallest, long → the longest. thin → the thinnest, hot → the hottest. tasty → the tastiest, busy → the busiest.",
      "cards": [
       {
        "t": "small",
        "c": 0,
        "why": "small → the *smallest*: просто + est."
       },
       {
        "t": "thin",
        "c": 1,
        "why": "thin → the *thinnest*: короткое слово, буква *n* удваивается."
       },
       {
        "t": "tasty",
        "c": 2,
        "why": "tasty → the *tastiest*: y меняется на *i*."
       },
       {
        "t": "long",
        "c": 0,
        "why": "long → the *longest*: просто + est."
       },
       {
        "t": "hot",
        "c": 1,
        "why": "hot → the *hottest*: короткое слово, буква *t* удваивается."
       },
       {
        "t": "busy",
        "c": 2,
        "why": "busy → the *busiest*: y меняется на *i*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Фото класса",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Самый = *the* … *est*. «Из всех» — *of* all. На *-y*: y → *i*; на *-e*: добавляем только *-st*; короткое big, fat — буква удваивается.",
   "items": [
    {
     "names": [
      "Granny",
      "Lulu"
     ],
     "scene": "Лулу показывает бабушке фото своего класса.",
     "lines": [
      {
       "who": 0,
       "t": "What a nice photo, Lulu! Who is this boy?"
      },
      {
       "who": 1,
       "t": "That's Tom. He is ___ boy in our class.",
       "opts": [
        {
         "t": "the tallest",
         "ok": true,
         "why": "«Самый высокий» — *the tallest*."
        },
        {
         "t": "tallest",
         "why": "Без *the* нельзя: перед «самым» всегда стоит *the*. Нужно: *the tallest* boy."
        },
        {
         "t": "the taller",
         "why": "*taller* — «выше». А Том самый высокий в классе — *the tallest*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And who is this little girl?"
      },
      {
       "who": 1,
       "t": "That's Kate. She is the youngest ___ all!",
       "opts": [
        {
         "t": "of",
         "ok": true,
         "why": "«Из всех» — *of* all: the youngest of all."
        },
        {
         "t": "from",
         "why": "По-русски «из всех», но по-английски — *of* all, не from."
        },
        {
         "t": "in",
         "why": "*in* — про место: in the class, in the zoo. «Из всех» — *of* all."
        }
       ]
      },
      {
       "who": 0,
       "t": "And this girl has got a big smile!"
      },
      {
       "who": 1,
       "t": "That's Ann. She is ___ girl in our class!",
       "opts": [
        {
         "t": "the funniest",
         "ok": true,
         "why": "funny → the *funniest*: y меняется на *i*."
        },
        {
         "t": "the funnyest",
         "why": "Ошибка в написании: на конце *-y* она меняется на *i*: the funniest."
        }
       ]
      },
      {
       "who": 0,
       "t": "And your teacher?"
      },
      {
       "who": 1,
       "t": "Miss Smith is ___ teacher in our school!",
       "opts": [
        {
         "t": "the nicest",
         "ok": true,
         "why": "nice кончается на *-e*, добавляем только *-st*: the nicest."
        },
        {
         "t": "the niceest",
         "why": "У nice уже есть *e* на конце — добавляем только *-st*: the nicest."
        }
       ]
      }
     ],
     "why": "Самый = *the* + слово + *est*: the tallest, the funniest, the nicest. «Из всех» — *of* all.",
     "retry": {
      "names": [
       "Larry",
       "Lulu"
      ],
      "scene": "Ларри и Лулу гуляют по зоопарку.",
      "lines": [
       {
        "who": 1,
        "t": "Look at the giraffe, Larry! It's ___ animal in the zoo!",
        "opts": [
         {
          "t": "the tallest",
          "ok": true,
          "why": "«Самое высокое» — *the tallest*."
         },
         {
          "t": "tallest",
          "why": "Без *the* нельзя: перед «самым» всегда стоит *the*. Нужно: *the tallest* animal."
         },
         {
          "t": "the taller",
          "why": "*taller* — «выше». А жираф самый высокий — *the tallest*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And the elephant is the biggest animal ___ the zoo.",
        "opts": [
         {
          "t": "in",
          "ok": true,
          "why": "Про место — *in*: in the zoo."
         },
         {
          "t": "of",
          "why": "*of* — в «из всех» (of all). Про место — *in* the zoo."
         }
        ]
       },
       {
        "who": 1,
        "t": "The monkeys are ___ animals here!",
        "opts": [
         {
          "t": "the funniest",
          "ok": true,
          "why": "funny → the *funniest*: y меняется на *i*."
         },
         {
          "t": "the funnyest",
          "why": "Ошибка в написании: на конце *-y* она меняется на *i*: the funniest."
         }
        ]
       },
       {
        "who": 0,
        "t": "Ha-ha! And look at this hippo. It's ___ of all!",
        "opts": [
         {
          "t": "the fattest",
          "ok": true,
          "why": "fat — короткое слово, *t* удваивается: the fattest."
         },
         {
          "t": "the fatest",
          "why": "В коротком слове fat буква *t* удваивается: the fa*tt*est."
         }
        ]
       }
      ],
      "why": "Самый = *the* + слово + *est*: the tallest, the funniest, the fattest. Про место — *in* the zoo."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "of или in?",
   "say": "Выбери слово для пропуска.",
   "hint": "«Из всех» — *of* all. Про место или группу — *in*: in the class, in the zoo.",
   "items": [
    {
     "q": "Tom is the oldest ___ all.",
     "opts": [
      {
       "t": "of",
       "ok": true,
       "why": "«Из всех» — *of* all."
      },
      {
       "t": "from",
       "why": "По-русски «из всех», но по-английски — *of* all, не from."
      },
      {
       "t": "in",
       "why": "*in* — про место (in the class). «Из всех» — *of* all."
      }
     ],
     "retry": {
      "q": "Ann is the funniest ___ all.",
      "opts": [
       {
        "t": "of",
        "ok": true,
        "why": "«Из всех» — *of* all."
       },
       {
        "t": "from",
        "why": "По-русски «из всех», но по-английски — *of* all, не from."
       },
       {
        "t": "in",
        "why": "*in* — про место (in the class). «Из всех» — *of* all."
       }
      ]
     }
    },
    {
     "q": "The elephant is the biggest animal ___ the zoo.",
     "opts": [
      {
       "t": "in",
       "ok": true,
       "why": "Про место — *in*: in the zoo."
      },
      {
       "t": "of",
       "why": "*of* — только в «из всех» (of all). «В зоопарке» — *in* the zoo."
      }
     ],
     "retry": {
      "q": "Tom is the fastest boy ___ the class.",
      "opts": [
       {
        "t": "in",
        "ok": true,
        "why": "Про класс (где?) — *in*: in the class."
       },
       {
        "t": "of",
        "why": "*of* — только в «из всех» (of all). «В классе» — *in* the class."
       }
      ]
     }
    },
    {
     "q": "My sister is the youngest ___ the family.",
     "opts": [
      {
       "t": "in",
       "ok": true,
       "why": "«В семье» — *in* the family."
      },
      {
       "t": "on",
       "why": "*on* — «на». «В семье» — *in* the family."
      }
     ],
     "retry": {
      "q": "Kate is the nicest girl ___ our school.",
      "opts": [
       {
        "t": "in",
        "ok": true,
        "why": "«В нашей школе» — *in* our school."
       },
       {
        "t": "on",
        "why": "*on* — «на». «В нашей школе» — *in* our school."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Проверь каждое «самый»: big, fat, thin — буква удваивается; на *-y* — y меняется на *i*.",
   "items": [
    {
     "task": "Нажми на все слова «самый», которые написаны *неправильно*.",
     "text": "Look at the animals in our zoo! The giraffe is the tallest. The hippo is the fatest. The monkey is the funniest. The elephant is the bigest of all.",
     "ok": [
      16,
      26
     ],
     "notes": {
      "11": "tall → the tallest: просто + est. Всё верно.",
      "16": "fat — короткое слово, *t* удваивается: the fa*tt*est.",
      "21": "funny → the funniest: y меняется на *i*. Всё верно.",
      "26": "big — короткое слово, *g* удваивается: the bi*gg*est."
     },
     "why": "Верно: the tallest, the funniest. С ошибкой: fatest → *fattest*, bigest → *biggest*.",
     "retry": {
      "task": "Нажми на все слова «самый», которые написаны *неправильно*.",
      "text": "Our class is great! Ann is the happyest girl. Kate is the nicest. Mike is the thinest boy. Tom is the fastest in the class.",
      "ok": [
       7,
       16
      ],
      "notes": {
       "7": "На *-y* она меняется на *i*: the happ*i*est.",
       "12": "nice кончается на *-e*, добавляем *-st*: the nicest. Всё верно.",
       "16": "thin — короткое слово, *n* удваивается: the thi*nn*est.",
       "21": "fast → the fastest: просто + est. Всё верно."
      },
      "why": "Верно: the nicest, the fastest. С ошибкой: happyest → *happiest*, thinest → *thinnest*."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "Сначала *кто*, потом *is*, потом *the* … *est*. «Из всех» — *of* all, «в зоопарке» — *in* the zoo.",
   "items": [
    {
     "ru": "Слон — самое большое животное в зоопарке.",
     "words": [
      "the",
      "elephant",
      "is",
      "the",
      "biggest",
      "animal",
      "in",
      "the",
      "zoo"
     ],
     "extra": [
      "of"
     ],
     "answer": "The elephant is the biggest animal in the zoo.",
     "alt": [
      "In the zoo the elephant is the biggest animal."
     ],
     "why": "Самый большой — *the biggest*, в зоопарке — *in* the zoo.",
     "extraWhy": {
      "of": "*of* — только в «из всех» (of all). «В зоопарке» — *in* the zoo."
     },
     "retry": {
      "ru": "Том — самый быстрый мальчик в классе.",
      "words": [
       "Tom",
       "is",
       "the",
       "fastest",
       "boy",
       "in",
       "the",
       "class"
      ],
      "extra": [
       "of"
      ],
      "answer": "Tom is the fastest boy in the class.",
      "alt": [
       "In the class Tom is the fastest boy."
      ],
      "why": "Самый быстрый — *the fastest*, в классе — *in* the class.",
      "extraWhy": {
       "of": "*of* — только в «из всех» (of all). «В классе» — *in* the class."
      }
     }
    },
    {
     "ru": "Ларри самый высокий из всех.",
     "words": [
      "Larry",
      "is",
      "the",
      "tallest",
      "of",
      "all"
     ],
     "extra": [
      "from"
     ],
     "answer": "Larry is the tallest of all.",
     "why": "Самый высокий — *the tallest*, из всех — *of* all.",
     "extraWhy": {
      "from": "По-русски «из всех», но по-английски — *of* all, не from."
     },
     "wrong": [
      {
       "a": "Larry is tallest the of all",
       "why": "*the* стоит прямо перед словом «самый»: the tallest."
      }
     ],
     "retry": {
      "ru": "Кейт самая младшая из всех.",
      "words": [
       "Kate",
       "is",
       "the",
       "youngest",
       "of",
       "all"
      ],
      "extra": [
       "from"
      ],
      "answer": "Kate is the youngest of all.",
      "why": "Самая младшая — *the youngest*, из всех — *of* all.",
      "extraWhy": {
       "from": "По-русски «из всех», но по-английски — *of* all, не from."
      },
      "wrong": [
       {
        "a": "Kate is youngest the of all",
        "why": "*the* стоит прямо перед словом «самый»: the youngest."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Прочитай предложение и реши: оно составлено правильно?",
   "hint": "Проверь три вещи: есть ли *the*, верно ли написано «самый» (-est), *of* all или *in* + место.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "The giraffe is the tallest animal in the zoo.",
       "ok": true,
       "why": "*the tallest* и *in* the zoo — всё верно.",
       "brief": "the tallest — верно."
      },
      {
       "s": "Larry is tallest boy in the class.",
       "ok": false,
       "why": "Без *the* нельзя: перед «самым» всегда стоит *the*. Larry is *the* tallest boy in the class.",
       "brief": "Нет the."
      },
      {
       "s": "Kate is the happiest girl of all.",
       "ok": true,
       "why": "happy → *the happiest*, «из всех» — *of* all. Всё верно.",
       "brief": "the happiest — верно."
      },
      {
       "s": "The elephant is the bigest animal in the zoo.",
       "ok": false,
       "why": "big — короткое слово, *g* удваивается: the *biggest*.",
       "brief": "Надо biggest."
      },
      {
       "s": "Tom is the fastest from all.",
       "ok": false,
       "why": "«Из всех» — *of* all: Tom is the fastest of all.",
       "brief": "Надо of all."
      }
     ],
     "why": "Самый = *the* + слово + *est*. «Из всех» — *of* all, про место — *in*.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "Granny is the oldest in the family.",
        "ok": true,
        "why": "*the oldest* и *in* the family — всё верно.",
        "brief": "the oldest — верно."
       },
       {
        "s": "The monkey is the funnyest animal in the zoo.",
        "ok": false,
        "why": "На *-y* она меняется на *i*: the *funniest*.",
        "brief": "Надо funniest."
       },
       {
        "s": "Ben is the shortest of all.",
        "ok": true,
        "why": "*the shortest* и *of* all — всё верно.",
        "brief": "the shortest — верно."
       },
       {
        "s": "The hippo is fattest animal in the zoo.",
        "ok": false,
        "why": "Без *the* нельзя: перед «самым» всегда стоит *the*. The hippo is *the* fattest animal in the zoo.",
        "brief": "Нет the."
       },
       {
        "s": "Ann is the nicest from all.",
        "ok": false,
        "why": "«Из всех» — *of* all: Ann is the nicest of all.",
        "brief": "Надо of all."
       }
      ],
      "why": "Самый = *the* + слово + *est*. «Из всех» — *of* all, про место — *in*."
     }
    }
   ]
  }
 ]
};
