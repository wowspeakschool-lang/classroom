/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-plurals",
 "grade": 5,
 "group": "10+",
 "module": "Module 2 · That's me!",
 "topic": "Plurals (regular)",
 "title": "Множественное число: -s, -es, -ies, -ves",
 "memo": {
  "rule": "Когда предметов *много*, к слову добавляем {o:-s}. Но у некоторых слов окончание пишется по-другому — смотри, *на что кончается* слово.",
  "table": {
   "head": [
    "Слово кончается на…",
    "Что делаем",
    "Пример"
   ],
   "rows": [
    [
     "большинство слов",
     "+ {o:s}",
     "doll → doll{o:s}\nкукла → куклы"
    ],
    [
     "s, ss, sh, ch, x, o",
     "+ {o:es}",
     "bus → bus{o:es}\nbox → box{o:es}\nmatch → match{o:es}"
    ],
    [
     "согласная + *y*",
     "y → {o:ies}",
     "lady → lad{o:ies}\nдама → дамы"
    ],
    [
     "гласная + *y*",
     "+ {o:s}",
     "toy → toy{o:s}\nигрушка → игрушки"
    ],
    [
     "f, fe",
     "f / fe → {o:ves}",
     "life → li{o:ves}\nscarf → scar{o:ves}"
    ]
   ]
  },
  "tables": [
   {
    "title": "Как звучит окончание",
    "head": [
     "Звук",
     "После чего",
     "Пример"
    ],
    "rows": [
     [
      "{p:[s]}\n«с»",
      "после глухих звуков [p], [t], [k], [f]",
      "book{o:s}, cat{o:s}"
     ],
     [
      "{p:[z]}\n«з»",
      "после звонких звуков и гласных",
      "doll{o:s}, toy{o:s}"
     ],
     [
      "{p:[ɪz]}\n«из»",
      "после s, ss, sh, ch, x",
      "bus{o:es}, box{o:es}, watch{o:es}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "two boxs",
    "good": "two boxes",
    "why": "После x — *-es*."
   },
   {
    "bad": "three toies",
    "good": "three toys",
    "why": "Перед y гласная (o) — просто *-s*."
   },
   {
    "bad": "two knifes",
    "good": "two knives",
    "why": "-fe → *-ves*."
   }
  ],
  "remember": "y → {o:ies} только после *согласной*: lady → lad{o:ies}. После гласной — просто {o:s}: toy{o:s}, boy{o:s}, day{o:s}.",
  "note": "На -o: tomato → tomato{o:es}, potato → potato{o:es}, hero → hero{o:es}. Окончание -oes звучит [z]. Но не все слова на -o: zoo → zoo{o:s}, photo → photo{o:s}.",
  "examples": [
   {
    "en": "I've got two dolls and three toy cars.",
    "ru": "У меня две куклы и три игрушечные машинки."
   },
   {
    "en": "My brother has got two watches.",
    "ru": "У моего брата двое часов."
   },
   {
    "en": "Lucy has got a lot of toys.",
    "ru": "У Люси много игрушек."
   },
   {
    "en": "My mum has got three scarves.",
    "ru": "У мамы три шарфа."
   },
   {
    "en": "Cats have got nine lives.",
    "ru": "У кошек девять жизней."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Как правильно написать?",
   "say": "Выбери слово во множественном числе.",
   "hint": "Обычно + *-s*. После s, ss, sh, ch, x, o — *-es*. Согласная + y → *-ies*, гласная + y → *-s*. f / fe → *-ves*.",
   "items": [
    {
     "q": "two ___ (box)",
     "opts": [
      {
       "t": "boxes",
       "ok": true,
       "why": "*box* кончается на x → + *es*: boxes."
      },
      {
       "t": "boxs",
       "why": "После x пишем *-es*, а не просто -s: boxes."
      },
      {
       "t": "boxies",
       "why": "*-ies* — только когда слово кончается на y. box → *boxes*."
      }
     ],
     "retry": {
      "q": "two ___ (watch)",
      "opts": [
       {
        "t": "watches",
        "ok": true,
        "why": "*watch* кончается на ch → + *es*: watches."
       },
       {
        "t": "watchs",
        "why": "После ch пишем *-es*, а не просто -s: watches."
       },
       {
        "t": "watchies",
        "why": "*-ies* — только когда слово кончается на y. watch → *watches*."
       }
      ]
     }
    },
    {
     "q": "three ___ (lady)",
     "opts": [
      {
       "t": "ladies",
       "ok": true,
       "why": "Перед y согласная (d) → y меняем на *ies*: ladies."
      },
      {
       "t": "ladys",
       "why": "Перед y согласная (d), поэтому y → *ies*: ladies."
      },
      {
       "t": "ladyes",
       "why": "y не остаётся: согласная + y → *ies*: ladies."
      }
     ],
     "retry": {
      "q": "three ___ (baby)",
      "opts": [
       {
        "t": "babies",
        "ok": true,
        "why": "Перед y согласная (b) → y меняем на *ies*: babies."
       },
       {
        "t": "babys",
        "why": "Перед y согласная (b), поэтому y → *ies*: babies."
       },
       {
        "t": "babyes",
        "why": "y не остаётся: согласная + y → *ies*: babies."
       }
      ]
     }
    },
    {
     "q": "two ___ (knife)",
     "opts": [
      {
       "t": "knives",
       "ok": true,
       "why": "*knife* кончается на fe → fe меняем на *ves*: knives."
      },
      {
       "t": "knifes",
       "why": "На -fe → *-ves*: knives."
      },
      {
       "t": "knivs",
       "why": "Не хватает e: -fe → *-ves*: knives."
      }
     ],
     "retry": {
      "q": "two ___ (wolf)",
      "opts": [
       {
        "t": "wolves",
        "ok": true,
        "why": "*wolf* кончается на f → f меняем на v + *es*: wolves."
       },
       {
        "t": "wolfs",
        "why": "На -f → *-ves*: wolves."
       },
       {
        "t": "wolvs",
        "why": "Не хватает e: -f → *-ves*: wolves."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Разложи по правилам",
   "say": "Как будет множественное число у этих слов?",
   "hint": "Обычно + *-s*. После s, ss, sh, ch, x, o — *-es*. Согласная + y → *-ies*, гласная + y → *-s*. f / fe → *-ves*.",
   "items": [
    {
     "cols": [
      "+ *s*",
      "+ *es*",
      "y → *ies*",
      "f / fe → *ves*"
     ],
     "why": "Обычно + s; после s, ss, sh, ch, x, o — es; согласная + y → ies; f / fe → ves.",
     "cards": [
      {
       "t": "doll",
       "c": 0,
       "why": "doll → doll*s*."
      },
      {
       "t": "toy",
       "c": 0,
       "why": "Перед y гласная (o) → просто + s: toy*s*."
      },
      {
       "t": "bus",
       "c": 1,
       "why": "Кончается на s → bus*es*."
      },
      {
       "t": "match",
       "c": 1,
       "why": "Кончается на ch → match*es*."
      },
      {
       "t": "family",
       "c": 2,
       "why": "Согласная (l) + y → famil*ies*."
      },
      {
       "t": "city",
       "c": 2,
       "why": "Согласная (t) + y → cit*ies*."
      },
      {
       "t": "life",
       "c": 3,
       "why": "-fe → li*ves*."
      },
      {
       "t": "shelf",
       "c": 3,
       "why": "-f → shel*ves*."
      }
     ],
     "retry": {
      "cols": [
       "+ *s*",
       "+ *es*",
       "y → *ies*",
       "f / fe → *ves*"
      ],
      "why": "Обычно + s; после s, ss, sh, ch, x, o — es; согласная + y → ies; f / fe → ves.",
      "cards": [
       {
        "t": "pen",
        "c": 0,
        "why": "pen → pen*s*."
       },
       {
        "t": "day",
        "c": 0,
        "why": "Перед y гласная (a) → просто + s: day*s*."
       },
       {
        "t": "fox",
        "c": 1,
        "why": "Кончается на x → fox*es*."
       },
       {
        "t": "toothbrush",
        "c": 1,
        "why": "Кончается на sh → toothbrush*es*."
       },
       {
        "t": "baby",
        "c": 2,
        "why": "Согласная (b) + y → bab*ies*."
       },
       {
        "t": "story",
        "c": 2,
        "why": "Согласная (r) + y → stor*ies*."
       },
       {
        "t": "knife",
        "c": 3,
        "why": "-fe → kni*ves*."
       },
       {
        "t": "leaf",
        "c": 3,
        "why": "-f → lea*ves*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши множественное число",
   "say": "Слово в скобках поставь во множественное число.",
   "hint": "Обычно + *-s*. После s, ss, sh, ch, x, o — *-es*. Согласная + y → *-ies*, гласная + y → *-s*. f / fe → *-ves*.",
   "items": [
    {
     "q": "My sister has got three new ___. (dress)",
     "answers": [
      "dresses"
     ],
     "why": "*dress* кончается на ss → + *es*: dresses.",
     "wrong": [
      {
       "a": [
        "dresss",
        "dreses"
       ],
       "why": "dress + *es* = dresses (две s остаются)."
      },
      {
       "a": [
        "dress"
       ],
       "why": "Платьев три — нужно множественное число: *dresses*."
      }
     ],
     "other": "После ss — *-es*: dresses.",
     "retry": {
      "q": "Our school has got five ___. (class)",
      "answers": [
       "classes"
      ],
      "why": "*class* кончается на ss → + *es*: classes.",
      "wrong": [
       {
        "a": [
         "classs",
         "clases"
        ],
        "why": "class + *es* = classes (две s остаются)."
       },
       {
        "a": [
         "class"
        ],
        "why": "Классов пять — нужно множественное число: *classes*."
       }
      ],
      "other": "После ss — *-es*: classes."
     }
    },
    {
     "q": "Russia has got a lot of big ___. (city)",
     "answers": [
      "cities"
     ],
     "why": "Согласная (t) + y → *ies*: cities.",
     "wrong": [
      {
       "a": [
        "citys"
       ],
       "why": "Перед y согласная (t), поэтому y → *ies*: cities."
      },
      {
       "a": [
        "cityes",
        "cityies"
       ],
       "why": "y не остаётся: согласная + y → *ies*: cities."
      }
     ],
     "other": "Согласная + y → *-ies*: cities.",
     "retry": {
      "q": "Grandma has got a big book of ___. (story)",
      "answers": [
       "stories"
      ],
      "why": "Согласная (r) + y → *ies*: stories.",
      "wrong": [
       {
        "a": [
         "storys"
        ],
        "why": "Перед y согласная (r), поэтому y → *ies*: stories."
       },
       {
        "a": [
         "storyes",
         "storyies"
        ],
        "why": "y не остаётся: согласная + y → *ies*: stories."
       }
      ],
      "other": "Согласная + y → *-ies*: stories."
     }
    },
    {
     "q": "Cats have got nine ___. (life)",
     "answers": [
      "lives"
     ],
     "why": "-fe → *ves*: lives.",
     "wrong": [
      {
       "a": [
        "lifes"
       ],
       "why": "На -fe → *-ves*: lives."
      },
      {
       "a": [
        "livs"
       ],
       "why": "Не хватает e: -fe → *-ves*: lives."
      }
     ],
     "other": "-f / -fe → *-ves*: lives.",
     "retry": {
      "q": "Look at those yellow ___! (leaf)",
      "answers": [
       "leaves"
      ],
      "why": "-f → *ves*: leaves.",
      "wrong": [
       {
        "a": [
         "leafs"
        ],
        "why": "На -f → *-ves*: leaves."
       },
       {
        "a": [
         "leavs"
        ],
        "why": "Не хватает e: -f → *-ves*: leaves."
       }
      ],
      "other": "-f / -fe → *-ves*: leaves."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Игрушечные звери",
   "say": "Выбери, как правильно написать слово.",
   "hint": "Обычно + *-s*. После s, ss, sh, ch, x, o — *-es*. Согласная + y → *-ies*, гласная + y → *-s*. f / fe → *-ves*.",
   "items": [
    {
     "names": [
      "Sam",
      "Lucy"
     ],
     "scene": "Люси собирает игрушечных зверей. Сэм пришёл посмотреть.",
     "lines": [
      {
       "who": 0,
       "t": "What's in that box, Lucy?"
      },
      {
       "who": 1,
       "t": "My toy animals! Look, I've got three ___.",
       "opts": [
        {
         "t": "foxes",
         "ok": true,
         "why": "fox кончается на x → *foxes*."
        },
        {
         "t": "foxs",
         "why": "После x — *-es*: foxes."
        },
        {
         "t": "foxies",
         "why": "*-ies* — только для слов на y. fox → *foxes*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! Have you got ___ too?",
       "opts": [
        {
         "t": "monkeys",
         "ok": true,
         "why": "Перед y гласная (e) → просто + s: *monkeys*."
        },
        {
         "t": "monkies",
         "why": "Перед y гласная (e), поэтому y не меняем: *monkeys*."
        },
        {
         "t": "monkeyes",
         "why": "Гласная + y → просто *-s*: monkeys."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, two. And I've got four ___.",
       "opts": [
        {
         "t": "wolves",
         "ok": true,
         "why": "wolf → f меняем на v + es: *wolves*."
        },
        {
         "t": "wolfs",
         "why": "На -f → *-ves*: wolves."
        },
        {
         "t": "wolfes",
         "why": "f меняется на v: *wolves*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Wow! My sister has got five toy ___.",
       "opts": [
        {
         "t": "puppies",
         "ok": true,
         "why": "Согласная (p) + y → *ies*: puppies."
        },
        {
         "t": "puppys",
         "why": "Перед y согласная (p), поэтому y → *ies*: puppies."
        },
        {
         "t": "puppyes",
         "why": "y не остаётся: согласная + y → *ies*: puppies."
        }
       ]
      }
     ],
     "why": "Смотри на конец слова: x → es, f → ves, согласная + y → ies, гласная + y → s.",
     "retry": {
      "names": [
       "Kate",
       "Tom"
      ],
      "scene": "Том показывает Кейт свои игрушки.",
      "lines": [
       {
        "who": 1,
        "t": "Look at my toys! I've got two ___.",
        "opts": [
         {
          "t": "donkeys",
          "ok": true,
          "why": "Перед y гласная (e) → просто + s: *donkeys*."
         },
         {
          "t": "donkies",
          "why": "Перед y гласная (e), поэтому y не меняем: *donkeys*."
         },
         {
          "t": "donkeyes",
          "why": "Гласная + y → просто *-s*: donkeys."
         }
        ]
       },
       {
        "who": 0,
        "t": "Nice! And what's in those ___?",
        "opts": [
         {
          "t": "boxes",
          "ok": true,
          "why": "box кончается на x → *boxes*."
         },
         {
          "t": "boxs",
          "why": "После x — *-es*: boxes."
         },
         {
          "t": "boxies",
          "why": "*-ies* — только для слов на y. box → *boxes*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Toy ___. I've got five!",
        "opts": [
         {
          "t": "wolves",
          "ok": true,
          "why": "wolf → f меняем на v + es: *wolves*."
         },
         {
          "t": "wolfs",
          "why": "На -f → *-ves*: wolves."
         },
         {
          "t": "wolfes",
          "why": "f меняется на v: *wolves*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! My brother has got ten toy ___.",
        "opts": [
         {
          "t": "butterflies",
          "ok": true,
          "why": "Согласная (l) + y → *ies*: butterflies."
         },
         {
          "t": "butterflys",
          "why": "Перед y согласная (l), поэтому y → *ies*: butterflies."
         },
         {
          "t": "butterflyes",
          "why": "y не остаётся: согласная + y → *ies*: butterflies."
         }
        ]
       }
      ],
      "why": "Смотри на конец слова: x → es, f → ves, согласная + y → ies, гласная + y → s."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или с ошибкой?",
   "hint": "Посмотри на последнюю букву слова, а если это y — на букву перед ней.",
   "items": [
    {
     "q": "Правильно ли написано множественное число?",
     "rows": [
      {
       "s": "boy — boys",
       "ok": true,
       "why": "Здесь всё верно: перед y гласная (o) → просто + s.",
       "brief": "гласная + y → s."
      },
      {
       "s": "baby — babys",
       "ok": false,
       "why": "Перед y согласная (b): *babies*.",
       "brief": "согласная + y → ies."
      },
      {
       "s": "fox — foxes",
       "ok": true,
       "why": "Здесь всё верно: после x → + es.",
       "brief": "x → es."
      },
      {
       "s": "wolf — wolfs",
       "ok": false,
       "why": "На -f → *-ves*: wolves.",
       "brief": "f → ves."
      },
      {
       "s": "potato — potatos",
       "ok": false,
       "why": "У potato окончание *-es*: potatoes.",
       "brief": "potato → potatoes."
      }
     ],
     "why": "Обычно + s; после s, ss, sh, ch, x, o — es; согласная + y → ies; гласная + y → s; f / fe → ves.",
     "retry": {
      "q": "Правильно ли написано множественное число?",
      "rows": [
       {
        "s": "key — keys",
        "ok": true,
        "why": "Здесь всё верно: перед y гласная (e) → просто + s.",
        "brief": "гласная + y → s."
       },
       {
        "s": "party — partys",
        "ok": false,
        "why": "Перед y согласная (t): *parties*.",
        "brief": "согласная + y → ies."
       },
       {
        "s": "brush — brushes",
        "ok": true,
        "why": "Здесь всё верно: после sh → + es.",
        "brief": "sh → es."
       },
       {
        "s": "shelf — shelfs",
        "ok": false,
        "why": "На -f → *-ves*: shelves.",
        "brief": "f → ves."
       },
       {
        "s": "tomato — tomatos",
        "ok": false,
        "why": "У tomato окончание *-es*: tomatoes.",
        "brief": "tomato → tomatoes."
       }
      ],
      "why": "Обычно + s; после s, ss, sh, ch, x, o — es; согласная + y → ies; гласная + y → s; f / fe → ves."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Один — много",
   "hint": "Обычно + *-s*. После s, ss, sh, ch, x, o — *-es*. Согласная + y → *-ies*, гласная + y → *-s*. f / fe → *-ves*.",
   "items": [
    {
     "pairs": [
      {
       "l": "lady",
       "r": "ladies",
       "why": "Согласная + y → *ies*."
      },
      {
       "l": "toy",
       "r": "toys",
       "why": "Гласная + y → просто *s*."
      },
      {
       "l": "leaf",
       "r": "leaves",
       "why": "-f → *ves*."
      },
      {
       "l": "fox",
       "r": "foxes",
       "why": "После x → *es*."
      },
      {
       "l": "tomato",
       "r": "tomatoes",
       "why": "tomato → tomato*es*."
      },
      {
       "l": "key",
       "r": "keys",
       "why": "Гласная + y → просто *s*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "baby",
        "r": "babies",
        "why": "Согласная + y → *ies*."
       },
       {
        "l": "boy",
        "r": "boys",
        "why": "Гласная + y → просто *s*."
       },
       {
        "l": "wolf",
        "r": "wolves",
        "why": "-f → *ves*."
       },
       {
        "l": "dress",
        "r": "dresses",
        "why": "После ss → *es*."
       },
       {
        "l": "potato",
        "r": "potatoes",
        "why": "potato → potato*es*."
       },
       {
        "l": "monkey",
        "r": "monkeys",
        "why": "Гласная + y → просто *s*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее по звуку",
   "say": "Произнеси слова вслух.",
   "hint": "После s, ss, sh, ch, x окончание -es звучит *[ɪz]* («из»). В остальных словах — [s] или [z].",
   "items": [
    {
     "q": "В трёх словах окончание звучит [ɪz]. Какое слово лишнее?",
     "cards": [
      {
       "t": "buses",
       "why": "bus*es* — после s звучит [ɪz]. Подходит."
      },
      {
       "t": "boxes",
       "why": "box*es* — после x звучит [ɪz]. Подходит."
      },
      {
       "t": "watches",
       "why": "watch*es* — после ch звучит [ɪz]. Подходит."
      },
      {
       "t": "dolls",
       "why": "doll*s* — после звонкого [l] звучит [z], а не [ɪz].",
       "ok": true
      }
     ],
     "why": "[ɪz] — после s, ss, sh, ch, x.",
     "retry": {
      "q": "В трёх словах окончание звучит [ɪz]. Какое слово лишнее?",
      "cards": [
       {
        "t": "classes",
        "why": "class*es* — после ss звучит [ɪz]. Подходит."
       },
       {
        "t": "matches",
        "why": "match*es* — после ch звучит [ɪz]. Подходит."
       },
       {
        "t": "toothbrushes",
        "why": "toothbrush*es* — после sh звучит [ɪz]. Подходит."
       },
       {
        "t": "books",
        "why": "book*s* — после глухого [k] звучит [s], а не [ɪz].",
        "ok": true
       }
      ],
      "why": "[ɪz] — после s, ss, sh, ch, x."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Проверь каждое слово во множественном числе: на что оно кончалось — s, ch, x, y, f?",
   "items": [
    {
     "task": "В рассказе три слова написаны с ошибкой. Нажми на них.",
     "text": "Kate has got two watchs. Her sisters have got red dresses. Our cousins have got three puppys. My grandparents have got two shelfs of books.",
     "ok": [
      4,
      16,
      22
     ],
     "notes": {
      "4": "После ch — *-es*: watches.",
      "16": "Согласная (p) + y → *puppies*.",
      "22": "-f → *-ves*: shelves.",
      "10": "dress + es — верно.",
      "6": "sister + s — верно.",
      "12": "cousin + s — верно.",
      "24": "book + s — верно."
     },
     "why": "watchs → watches; puppys → puppies; shelfs → shelves.",
     "retry": {
      "task": "В рассказе три слова написаны с ошибкой. Нажми на них.",
      "text": "Sam has got five matchs in a box. His friends have got new keys. The ladys have got big hats. The wolfs at the zoo are grey.",
      "ok": [
       4,
       15,
       21
      ],
      "notes": {
       "4": "После ch — *-es*: matches.",
       "15": "Согласная (d) + y → *ladies*.",
       "21": "-f → *-ves*: wolves.",
       "13": "Гласная + y → просто s: keys — верно.",
       "9": "friend + s — верно.",
       "19": "hat + s — верно."
      },
      "why": "matchs → matches; ladys → ladies; wolfs → wolves."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Один → много",
   "say": "Перепиши предложение целиком по заданию.",
   "hint": "Обычно + *-s*. После s, ss, sh, ch, x, o — *-es*. Согласная + y → *-ies*, гласная + y → *-s*. f / fe → *-ves*. a / an перед словом убираем.",
   "items": [
    {
     "src": "I've got a toy.",
     "task": "Скажи, что их три (three)",
     "answers": [
      "I've got three toys.",
      "I have got three toys."
     ],
     "why": "Гласная + y → просто + s: three *toys*.",
     "wrong": [
      {
       "a": [
        "I've got three toies.",
        "I have got three toies."
       ],
       "why": "Перед y гласная (o) — y не меняем: *toys*."
      },
      {
       "a": [
        "I've got three toy.",
        "I have got three toy."
       ],
       "why": "Игрушек три — нужно *toys*."
      },
      {
       "a": [
        "I've got a three toys.",
        "I've got three a toys."
       ],
       "why": "С three артикль a не нужен: I've got three toys."
      }
     ],
     "other": "Нужно: I've got three toys.",
     "retry": {
      "src": "I've got a key.",
      "task": "Скажи, что их три (three)",
      "answers": [
       "I've got three keys.",
       "I have got three keys."
      ],
      "why": "Гласная + y → просто + s: three *keys*.",
      "wrong": [
       {
        "a": [
         "I've got three keies.",
         "I have got three keies.",
         "I've got three kies."
        ],
        "why": "Перед y гласная (e) — y не меняем: *keys*."
       },
       {
        "a": [
         "I've got three key.",
         "I have got three key."
        ],
        "why": "Ключей три — нужно *keys*."
       },
       {
        "a": [
         "I've got a three keys.",
         "I've got three a keys."
        ],
        "why": "С three артикль a не нужен: I've got three keys."
       }
      ],
      "other": "Нужно: I've got three keys."
     }
    },
    {
     "src": "Kate has got a watch.",
     "task": "Скажи, что их две (two)",
     "answers": [
      "Kate has got two watches."
     ],
     "why": "После ch → + es: two *watches*.",
     "wrong": [
      {
       "a": [
        "Kate has got two watchs."
       ],
       "why": "После ch — *-es*: watches."
      },
      {
       "a": [
        "Kate has got two watch."
       ],
       "why": "Часов двое — нужно *watches*."
      },
      {
       "a": [
        "Kate have got two watches."
       ],
       "why": "Кейт — she → *has* got. Меняем только слово watch."
      }
     ],
     "other": "Нужно: Kate has got two watches.",
     "retry": {
      "src": "Sam has got a toothbrush.",
      "task": "Скажи, что их две (two)",
      "answers": [
       "Sam has got two toothbrushes."
      ],
      "why": "После sh → + es: two *toothbrushes*.",
      "wrong": [
       {
        "a": [
         "Sam has got two toothbrushs."
        ],
        "why": "После sh — *-es*: toothbrushes."
       },
       {
        "a": [
         "Sam has got two toothbrush."
        ],
        "why": "Щёток две — нужно *toothbrushes*."
       },
       {
        "a": [
         "Sam have got two toothbrushes."
        ],
        "why": "Сэм — he → *has* got. Меняем только слово toothbrush."
       }
      ],
      "other": "Нужно: Sam has got two toothbrushes."
     }
    },
    {
     "src": "This shelf is new.",
     "task": "Сделай множественное число",
     "answers": [
      "These shelves are new."
     ],
     "why": "this → these, is → are, shelf → *shelves*.",
     "wrong": [
      {
       "a": [
        "These shelfs are new."
       ],
       "why": "-f → *-ves*: shelves."
      },
      {
       "a": [
        "These shelves is new."
       ],
       "why": "Полок много — *are*."
      },
      {
       "a": [
        "This shelves are new."
       ],
       "why": "Много — *these*: These shelves are new."
      }
     ],
     "other": "Нужно: These shelves are new.",
     "retry": {
      "src": "This leaf is yellow.",
      "task": "Сделай множественное число",
      "answers": [
       "These leaves are yellow."
      ],
      "why": "this → these, is → are, leaf → *leaves*.",
      "wrong": [
       {
        "a": [
         "These leafs are yellow."
        ],
        "why": "-f → *-ves*: leaves."
       },
       {
        "a": [
         "These leaves is yellow."
        ],
        "why": "Листьев много — *are*."
       },
       {
        "a": [
         "This leaves are yellow."
        ],
        "why": "Много — *these*: These leaves are yellow."
       }
      ],
      "other": "Нужно: These leaves are yellow."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Как звучит окончание?",
   "say": "Произнеси каждое слово и разложи по звуку окончания.",
   "hint": "Глухой звук в конце ([p], [t], [k], [f]) → [s]. Звонкий или гласный → [z]. s, ss, sh, ch, x → [ɪz].",
   "items": [
    {
     "cols": [
      "*[s]* «с»",
      "*[z]* «з»",
      "*[ɪz]* «из»"
     ],
     "why": "[s] — после глухих [p], [t], [k], [f]; [z] — после звонких и гласных; [ɪz] — после s, ss, sh, ch, x.",
     "cards": [
      {
       "t": "books",
       "c": 0,
       "why": "book кончается на глухой [k] → [s]."
      },
      {
       "t": "cats",
       "c": 0,
       "why": "cat кончается на глухой [t] → [s]."
      },
      {
       "t": "dolls",
       "c": 1,
       "why": "doll кончается на звонкий [l] → [z]."
      },
      {
       "t": "toys",
       "c": 1,
       "why": "toy кончается на гласный звук → [z]."
      },
      {
       "t": "pens",
       "c": 1,
       "why": "pen кончается на звонкий [n] → [z]."
      },
      {
       "t": "buses",
       "c": 2,
       "why": "bus кончается на s → [ɪz]."
      },
      {
       "t": "boxes",
       "c": 2,
       "why": "box кончается на x → [ɪz]."
      }
     ],
     "retry": {
      "cols": [
       "*[s]* «с»",
       "*[z]* «з»",
       "*[ɪz]* «из»"
      ],
      "why": "[s] — после глухих [p], [t], [k], [f]; [z] — после звонких и гласных; [ɪz] — после s, ss, sh, ch, x.",
      "cards": [
       {
        "t": "stamps",
        "c": 0,
        "why": "stamp кончается на глухой [p] → [s]."
       },
       {
        "t": "desks",
        "c": 0,
        "why": "desk кончается на глухой [k] → [s]."
       },
       {
        "t": "shells",
        "c": 1,
        "why": "shell кончается на звонкий [l] → [z]."
       },
       {
        "t": "boys",
        "c": 1,
        "why": "boy кончается на гласный звук → [z]."
       },
       {
        "t": "dogs",
        "c": 1,
        "why": "dog кончается на звонкий [g] → [z]."
       },
       {
        "t": "classes",
        "c": 2,
        "why": "class кончается на ss → [ɪz]."
       },
       {
        "t": "matches",
        "c": 2,
        "why": "match кончается на ch → [ɪz]."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильное.",
   "hint": "Обычно + *-s*. После s, ss, sh, ch, x, o — *-es*. Согласная + y → *-ies*, гласная + y → *-s*. f / fe → *-ves*.",
   "items": [
    {
     "s": "Look at those wolfs!",
     "bad": 3,
     "fix": [
      "wolves"
     ],
     "why": "-f → *-ves*: wolves.",
     "wrong": [
      {
       "a": [
        "wolfes"
       ],
       "why": "f меняется на v: *wolves*."
      },
      {
       "a": [
        "wolf"
       ],
       "why": "those — много: нужно *wolves*."
      }
     ],
     "pick": {
      "2": "*those* — верно: волков много."
     },
     "retry": {
      "s": "Look at those leafs!",
      "bad": 3,
      "fix": [
       "leaves"
      ],
      "why": "-f → *-ves*: leaves.",
      "wrong": [
       {
        "a": [
         "leafes"
        ],
        "why": "f меняется на v: *leaves*."
       },
       {
        "a": [
         "leaf"
        ],
        "why": "those — много: нужно *leaves*."
       }
      ],
      "pick": {
       "2": "*those* — верно: листьев много."
      }
     }
    },
    {
     "s": "The monkies are funny.",
     "bad": 1,
     "fix": [
      "monkeys"
     ],
     "why": "Перед y гласная (e) → просто + s: *monkeys*.",
     "wrong": [
      {
       "a": [
        "monkeyes"
       ],
       "why": "Гласная + y → просто *-s*: monkeys."
      },
      {
       "a": [
        "monkey"
       ],
       "why": "are — много: нужно *monkeys*."
      }
     ],
     "pick": {
      "2": "*are* — верно: обезьян много.",
      "3": "*funny* — верно. Ищи слово во множественном числе."
     },
     "retry": {
      "s": "My grandpa has got two donkies.",
      "bad": 5,
      "fix": [
       "donkeys"
      ],
      "why": "Перед y гласная (e) → просто + s: *donkeys*.",
      "wrong": [
       {
        "a": [
         "donkeyes"
        ],
        "why": "Гласная + y → просто *-s*: donkeys."
       },
       {
        "a": [
         "donkey"
        ],
        "why": "two — много: нужно *donkeys*."
       }
      ],
      "pick": {
       "2": "*has got* — верно: дедушка — he.",
       "4": "*two* — верно. Ищи ошибку в следующем слове."
      }
     }
    }
   ]
  }
 ]
};
