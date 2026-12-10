/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-possessive-s-more",
 "grade": 6,
 "group": "10+",
 "module": "Module 1 · Who's who?",
 "topic": "Possessive case ('s)",
 "title": "Possessive 's: James's sister, at the baker's",
 "memo": {
  "rule": "С {b:'s} говорят не только о вещах. Так называют *родных* (Tom{b:'s} uncle — дядя Тома), *магазины* (at the baker{b:'s} — в булочной) и *чей-то дом* (at Bob{b:'s} — у Боба дома).",
  "table": {
   "head": [
    "*Что*",
    "*Пример*"
   ],
   "rows": [
    [
     "*кто кому кем*",
     "Tom{b:'s} uncle\nдядя Тома"
    ],
    [
     "*магазин, врач*",
     "at the baker{b:'s}\nв булочной\nat the doctor{b:'s}\nу врача"
    ],
    [
     "*чей-то дом*",
     "at Bob{b:'s}\nу Боба дома"
    ],
    [
     "*имя на -s*",
     "James{b:'s} sister\nили James{o:'} sister\nсестра Джеймса"
    ]
   ]
  },
  "tables": [
   {
    "title": "Где это?",
    "head": [
     "*Место*",
     "*Что это*"
    ],
    "rows": [
     [
      "at the baker{b:'s}",
      "в булочной"
     ],
     [
      "at the butcher{b:'s}",
      "в мясной лавке"
     ],
     [
      "at the florist{b:'s}",
      "в цветочном магазине"
     ],
     [
      "at the chemist{b:'s}",
      "в аптеке"
     ],
     [
      "at the dentist{b:'s}",
      "у зубного врача"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I'm at the baker.",
    "good": "I'm at the baker's.",
    "why": "Это магазин — нужен *'s* (= the baker's shop)."
   },
   {
    "bad": "We're at Bob.",
    "good": "We're at Bob's.",
    "why": "«У Боба дома» — *at Bob's*."
   },
   {
    "bad": "Jamess' bike",
    "good": "James's bike / James' bike",
    "why": "Имя на -s: *'s* или только *'* после s."
   }
  ],
  "remember": "*at the baker's* = at the baker's shop, *at Bob's* = at Bob's house: слово shop или house не говорим.",
  "note": "Обе формы верны: James's и James', Doris's и Doris'. В заданиях принимаем обе.",
  "examples": [
   {
    "en": "Derek is Kate's cousin.",
    "ru": "Дерек — двоюродный брат Кейт."
   },
   {
    "en": "Mum is at the baker's.",
    "ru": "Мама в булочной."
   },
   {
    "en": "Let's have lunch at Granny's.",
    "ru": "Давай пообедаем у бабушки."
   },
   {
    "en": "This is Doris's hat.",
    "ru": "Это шляпа Дорис."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что где купить?",
   "hint": "baker — пекарь, butcher — мясник, florist — продавец цветов, chemist — аптекарь. at the …'s — в их магазине.",
   "items": [
    {
     "pairs": [
      {
       "l": "at the baker's",
       "r": "bread",
       "why": "*baker* — пекарь, в булочной покупаем хлеб."
      },
      {
       "l": "at the butcher's",
       "r": "meat",
       "why": "*butcher* — мясник, в мясной лавке покупаем мясо."
      },
      {
       "l": "at the florist's",
       "r": "flowers",
       "why": "*florist* — продавец цветов, в цветочном магазине — цветы."
      },
      {
       "l": "at the chemist's",
       "r": "medicine",
       "why": "*chemist* — аптекарь, в аптеке — лекарства."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "at the baker's",
        "r": "a cake",
        "why": "В булочной покупаем торт, хлеб, булочки."
       },
       {
        "l": "at the butcher's",
        "r": "chicken",
        "why": "В мясной лавке покупаем мясо, курицу."
       },
       {
        "l": "at the florist's",
        "r": "roses",
        "why": "В цветочном магазине покупаем розы."
       },
       {
        "l": "at the chemist's",
        "r": "cough sweets",
        "why": "В аптеке покупаем лекарства, леденцы от кашля."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Родные: Tom's uncle. Магазин: at the baker's. Чей-то дом: at Bob's. Имя на -s: James's или James'.",
   "items": [
    {
     "q": "We haven't got any bread. Can you go to the ___?",
     "opts": [
      {
       "t": "baker's",
       "why": "Это магазин — *the baker's* (= the baker's shop).",
       "ok": true
      },
      {
       "t": "baker",
       "why": "*the baker* — сам пекарь. Магазин — *the baker's*."
      },
      {
       "t": "bakers'",
       "why": "Апостроф после s — когда хозяев много. Булочная — *the baker's*."
      }
     ],
     "retry": {
      "q": "Granny wants some roses. Let's go to the ___.",
      "opts": [
       {
        "t": "florist's",
        "why": "Это магазин — *the florist's* (= the florist's shop).",
        "ok": true
       },
       {
        "t": "florist",
        "why": "*the florist* — сам продавец цветов. Магазин — *the florist's*."
       },
       {
        "t": "florists'",
        "why": "Апостроф после s — когда хозяев много. Цветочный магазин — *the florist's*."
       }
      ]
     }
    },
    {
     "q": "Peter is my mum's brother. He's my ___.",
     "opts": [
      {
       "t": "uncle",
       "why": "Брат мамы — *дядя*: uncle.",
       "ok": true
      },
      {
       "t": "cousin",
       "why": "*cousin* — двоюродный брат, сын дяди или тёти. Брат мамы — *uncle*."
      },
      {
       "t": "grandad",
       "why": "*grandad* — дедушка, папа мамы. Брат мамы — *uncle*."
      }
     ],
     "retry": {
      "q": "Sue is my dad's sister. She's my ___.",
      "opts": [
       {
        "t": "aunt",
        "why": "Сестра папы — *тётя*: aunt.",
        "ok": true
       },
       {
        "t": "cousin",
        "why": "*cousin* — двоюродная сестра, дочь дяди или тёти. Сестра папы — *aunt*."
       },
       {
        "t": "grandma",
        "why": "*grandma* — бабушка, мама папы. Сестра папы — *aunt*."
       }
      ]
     }
    },
    {
     "q": "Where's ___ sister? — She's at school.",
     "opts": [
      {
       "t": "James's",
       "why": "Имя на -s: можно *James's* (или James').",
       "ok": true
      },
      {
       "t": "Jame's",
       "why": "Имя — James, его не режем: *James's* или *James'*."
      },
      {
       "t": "Jamess'",
       "why": "Лишняя s. Имя на -s: *James's* или *James'*."
      }
     ],
     "retry": {
      "q": "Is this ___ hat? — Yes, it's hers.",
      "opts": [
       {
        "t": "Doris's",
        "why": "Имя на -s: можно *Doris's* (или Doris').",
        "ok": true
       },
       {
        "t": "Dori's",
        "why": "Имя — Doris, его не режем: *Doris's* или *Doris'*."
       },
       {
        "t": "Doriss'",
        "why": "Лишняя s. Имя на -s: *Doris's* или *Doris'*."
       }
      ]
     }
    },
    {
     "q": "There's a party at ___ on Saturday. Are you coming?",
     "opts": [
      {
       "t": "Bob's",
       "why": "«У Боба дома» — *at Bob's*, слово house не говорим.",
       "ok": true
      },
      {
       "t": "Bob",
       "why": "*at Bob* — непонятно, где. «У Боба дома» — *at Bob's*."
      },
      {
       "t": "Bobs'",
       "why": "Боб один, имя не на -s: *Bob's*."
      }
     ],
     "retry": {
      "q": "I'm sleeping at ___ tonight. She lives near the sea.",
      "opts": [
       {
        "t": "Granny's",
        "why": "«У бабушки дома» — *at Granny's*, слово house не говорим.",
        "ok": true
       },
       {
        "t": "Granny",
        "why": "*at Granny* — непонятно, где. «У бабушки дома» — *at Granny's*."
       },
       {
        "t": "Grannys'",
        "why": "Бабушка одна: *Granny's*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Что значит 's?",
   "say": "Разложи: кто кому кем приходится, а где — место?",
   "hint": "Родные: Tom's uncle — дядя Тома. Место: at the baker's — в булочной, at Bob's — у Боба дома.",
   "items": [
    {
     "cols": [
      "Кто кому кем",
      "Место"
     ],
     "why": "Tom's uncle, my mum's sister — родные; at the baker's, at Bob's — места.",
     "cards": [
      {
       "t": "Tom's uncle",
       "c": 0,
       "why": "*Tom's uncle* — дядя Тома."
      },
      {
       "t": "at the baker's",
       "c": 1,
       "why": "*at the baker's* — в булочной."
      },
      {
       "t": "my mum's sister",
       "c": 0,
       "why": "*my mum's sister* — сестра мамы, тётя."
      },
      {
       "t": "at Granny's",
       "c": 1,
       "why": "*at Granny's* — у бабушки дома."
      },
      {
       "t": "James's cousin",
       "c": 0,
       "why": "*James's cousin* — двоюродный брат Джеймса."
      },
      {
       "t": "at the dentist's",
       "c": 1,
       "why": "*at the dentist's* — у зубного врача."
      }
     ],
     "retry": {
      "cols": [
       "Кто кому кем",
       "Место"
      ],
      "why": "Kate's brother, my dad's aunt — родные; at the butcher's, at Chris's — места.",
      "cards": [
       {
        "t": "Kate's brother",
        "c": 0,
        "why": "*Kate's brother* — брат Кейт."
       },
       {
        "t": "at the butcher's",
        "c": 1,
        "why": "*at the butcher's* — в мясной лавке."
       },
       {
        "t": "my dad's aunt",
        "c": 0,
        "why": "*my dad's aunt* — тётя папы."
       },
       {
        "t": "at Chris's",
        "c": 1,
        "why": "*at Chris's* — у Криса дома."
       },
       {
        "t": "Doris's son",
        "c": 0,
        "why": "*Doris's son* — сын Дорис."
       },
       {
        "t": "at the doctor's",
        "c": 1,
        "why": "*at the doctor's* — у врача."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши слово с 's",
   "say": "Впиши слово из скобок в нужной форме.",
   "hint": "Родные: Tom's uncle. Магазин: at the baker's. Чей-то дом: at Bob's. Имя на -s: James's или James'.",
   "items": [
    {
     "q": "Uncle Peter is my ___ brother. (dad)",
     "answers": [
      "dad's"
     ],
     "why": "Брат папы — *my dad's* brother.",
     "wrong": [
      {
       "a": [
        "dads'"
       ],
       "why": "Папа один: *dad's*."
      },
      {
       "a": [
        "dad",
        "dads"
       ],
       "why": "Нужен *'s*: my dad's brother."
      }
     ],
     "other": "Чей брат? Папы. Что добавить к dad?",
     "retry": {
      "q": "Aunt Mary is my ___ sister. (mum)",
      "answers": [
       "mum's"
      ],
      "why": "Сестра мамы — *my mum's* sister.",
      "wrong": [
       {
        "a": [
         "mums'"
        ],
        "why": "Мама одна: *mum's*."
       },
       {
        "a": [
         "mum",
         "mums"
        ],
        "why": "Нужен *'s*: my mum's sister."
       }
      ],
      "other": "Чья сестра? Мамы. Что добавить к mum?"
     }
    },
    {
     "q": "I need some meat for dinner. I'm going to the ___. (butcher)",
     "answers": [
      "butcher's"
     ],
     "why": "Мясная лавка — *the butcher's*.",
     "wrong": [
      {
       "a": [
        "butcher"
       ],
       "why": "*the butcher* — сам мясник. Магазин — *the butcher's*."
      },
      {
       "a": [
        "butchers'",
        "butchers"
       ],
       "why": "Мясная лавка — *the butcher's*."
      }
     ],
     "other": "Это магазин. Что добавить к butcher?",
     "retry": {
      "q": "I've got a bad cold. I'm going to the ___. (chemist)",
      "answers": [
       "chemist's"
      ],
      "why": "Аптека — *the chemist's*.",
      "wrong": [
       {
        "a": [
         "chemist"
        ],
        "why": "*the chemist* — сам аптекарь. Аптека — *the chemist's*."
       },
       {
        "a": [
         "chemists'",
         "chemists"
        ],
        "why": "Аптека — *the chemist's*."
       }
      ],
      "other": "Это магазин. Что добавить к chemist?"
     }
    },
    {
     "q": "This is ___ bike. He rides it every day. (James)",
     "answers": [
      "James's",
      "James'"
     ],
     "why": "Имя на -s: *James's* или *James'* — обе формы верны.",
     "wrong": [
      {
       "a": [
        "Jame's",
        "Jamess'"
       ],
       "why": "Имя James не меняем: *James's* или *James'*."
      },
      {
       "a": [
        "James"
       ],
       "why": "Нужен апостроф: *James's* bike."
      }
     ],
     "other": "Имя кончается на -s. Что можно добавить?",
     "retry": {
      "q": "This is ___ phone. She's my aunt. (Doris)",
      "answers": [
       "Doris's",
       "Doris'"
      ],
      "why": "Имя на -s: *Doris's* или *Doris'* — обе формы верны.",
      "wrong": [
       {
        "a": [
         "Dori's",
         "Doriss'"
        ],
        "why": "Имя Doris не меняем: *Doris's* или *Doris'*."
       },
       {
        "a": [
         "Doris"
        ],
        "why": "Нужен апостроф: *Doris's* phone."
       }
      ],
      "other": "Имя кончается на -s. Что можно добавить?"
     }
    },
    {
     "q": "We watch films at ___ every Friday. His flat is next to ours. (Bob)",
     "answers": [
      "Bob's"
     ],
     "why": "«У Боба дома» — *at Bob's*.",
     "wrong": [
      {
       "a": [
        "Bob"
       ],
       "why": "*at Bob* — непонятно, где. «У Боба дома» — *at Bob's*."
      },
      {
       "a": [
        "Bobs'",
        "Bobs"
       ],
       "why": "Боб один, имя не на -s: *Bob's*."
      }
     ],
     "other": "«У Боба дома». Что добавить к Bob?",
     "retry": {
      "q": "I do my homework at ___ after school. She's my best friend. (Kate)",
      "answers": [
       "Kate's"
      ],
      "why": "«У Кейт дома» — *at Kate's*.",
      "wrong": [
       {
        "a": [
         "Kate"
        ],
        "why": "*at Kate* — непонятно, где. «У Кейт дома» — *at Kate's*."
       },
       {
        "a": [
         "Kates'",
         "Kates"
        ],
        "why": "Кейт одна, имя не на -s: *Kate's*."
       }
      ],
      "other": "«У Кейт дома». Что добавить к Kate?"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Где все?",
   "hint": "Родные: Tom's uncle. Магазин: at the baker's. Чей-то дом: at Bob's. Имя на -s: James's или James'.",
   "items": [
    {
     "names": [
      "Chris",
      "Mum"
     ],
     "scene": "Суббота. Крис приходит домой, а там почти никого нет. Он звонит маме.",
     "lines": [
      {
       "who": 0,
       "t": "Mum, where are you?"
      },
      {
       "who": 1,
       "t": "I'm at the ___. I'm buying a cake for Granny.",
       "opts": [
        {
         "t": "baker's",
         "why": "Торт покупают в булочной — *at the baker's*.",
         "ok": true
        },
        {
         "t": "baker",
         "why": "*the baker* — сам пекарь. Магазин — *the baker's*."
        },
        {
         "t": "butcher's",
         "why": "*at the butcher's* — в мясной лавке, торта там нет. Нужно *baker's*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And where's Dad?"
      },
      {
       "who": 1,
       "t": "He's at the ___. He's got a bad tooth.",
       "opts": [
        {
         "t": "dentist's",
         "why": "Болит зуб — идём к зубному: *at the dentist's*.",
         "ok": true
        },
        {
         "t": "dentist",
         "why": "*the dentist* — сам врач. «У зубного» — *at the dentist's*."
        },
        {
         "t": "florist's",
         "why": "*at the florist's* — в цветочном. С больным зубом — *at the dentist's*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And my sister?"
      },
      {
       "who": 1,
       "t": "Lucy is at ___. They're doing their homework together.",
       "opts": [
        {
         "t": "Doris's",
         "why": "«У Дорис дома», имя на -s: *at Doris's* (или Doris').",
         "ok": true
        },
        {
         "t": "Doris",
         "why": "*at Doris* — непонятно, где. «У Дорис дома» — *at Doris's*."
        },
        {
         "t": "Dori's",
         "why": "Имя Doris не меняем: *Doris's*."
        }
       ]
      }
     ],
     "why": "Магазин и врач — at the baker's, at the dentist's; чей-то дом — at Doris's.",
     "retry": {
      "names": [
       "Ann",
       "Dad"
      ],
      "scene": "Аня собирается на день рождения к тёте и спрашивает папу о планах.",
      "lines": [
       {
        "who": 0,
        "t": "Dad, is the party at ___ house?",
        "opts": [
         {
          "t": "Aunt Sue's",
          "why": "Дом тёти Сью — *Aunt Sue's* house.",
          "ok": true
         },
         {
          "t": "Aunt Sue",
          "why": "Без *'s* не видно, что дом тёти: *Aunt Sue's* house."
         },
         {
          "t": "Aunt Sues'",
          "why": "Тётя одна, её имя Sue: *Aunt Sue's*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, at six. Uncle Tony is coming too. He's ___ brother.",
        "opts": [
         {
          "t": "Aunt Sue's",
          "why": "Тони — брат тёти Сью: *Aunt Sue's* brother.",
          "ok": true
         },
         {
          "t": "Aunt Sue",
          "why": "Без *'s* не видно, чей брат: *Aunt Sue's* brother."
         },
         {
          "t": "Aunt Sues'",
          "why": "Тётя одна, её имя Sue: *Aunt Sue's*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! Let's buy some flowers for Aunt Sue."
       },
       {
        "who": 1,
        "t": "OK. Let's go to the ___ first.",
        "opts": [
         {
          "t": "florist's",
          "why": "Цветы — в цветочном магазине: *the florist's*.",
          "ok": true
         },
         {
          "t": "florist",
          "why": "*the florist* — сам продавец. Магазин — *the florist's*."
         },
         {
          "t": "chemist's",
          "why": "*the chemist's* — аптека. Цветы — *the florist's*."
         }
        ]
       }
      ],
      "why": "Чей дом — Aunt Sue's house; кто кому кем — Aunt Sue's brother; магазин — the florist's."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "Родные: Tom's uncle. Магазин: at the baker's. Чей-то дом: at Bob's. Имя на -s: James's или James'.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "Mum is at the butcher's.",
       "ok": true,
       "why": "Всё верно: мясная лавка — *the butcher's*.",
       "brief": "Магазин — *'s*."
      },
      {
       "s": "I'm going to the baker for bread.",
       "ok": false,
       "why": "Магазин — *the baker's*: I'm going to the baker's for bread.",
       "brief": "Нужно *baker's*."
      },
      {
       "s": "This is James' sister, Lucy.",
       "ok": true,
       "why": "Всё верно: имя на -s, можно только апостроф — *James'*.",
       "brief": "*James'* — верно."
      },
      {
       "s": "We're having tea at Granny.",
       "ok": false,
       "why": "«У бабушки дома» — *at Granny's*.",
       "brief": "Нужно *Granny's*."
      },
      {
       "s": "Derek is my aunt's son.",
       "ok": true,
       "why": "Всё верно: сын тёти — *my aunt's* son.",
       "brief": "Тётя одна — *'s*."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "Dad is at the doctor's.",
        "ok": true,
        "why": "Всё верно: у врача — *at the doctor's*.",
        "brief": "Врач — *'s*."
       },
       {
        "s": "Let's buy roses at the florist.",
        "ok": false,
        "why": "Магазин — *the florist's*: Let's buy roses at the florist's.",
        "brief": "Нужно *florist's*."
       },
       {
        "s": "This is Doris's cat.",
        "ok": true,
        "why": "Всё верно: имя на -s, можно *'s* — *Doris's*.",
        "brief": "*Doris's* — верно."
       },
       {
        "s": "I'm staying at Bob tonight.",
        "ok": false,
        "why": "«У Боба дома» — *at Bob's*.",
        "brief": "Нужно *Bob's*."
       },
       {
        "s": "Sue is my dad's sister.",
        "ok": true,
        "why": "Всё верно: сестра папы — *my dad's* sister.",
        "brief": "Папа один — *'s*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди места",
   "hint": "Место: магазин (at the baker's), врач (at the doctor's) или чей-то дом (at Chris's). Если после 's стоит человек (Chris's mum) — это родные, не место.",
   "items": [
    {
     "task": "Нажми на все слова с 's, которые означают *место*: магазин, врача или чей-то дом.",
     "text": "On Saturday I go to the baker's for bread. Then I meet my friend Chris, and we go to Chris's for lunch. Chris's mum is a great cook! After lunch we buy flowers at the florist's for Chris's grandma.",
     "ok": [
      6,
      19,
      35
     ],
     "notes": {
      "6": "*the baker's* — булочная.",
      "19": "*to Chris's* — к Крису домой.",
      "22": "*Chris's mum* — мама Криса: это родные, а не место.",
      "35": "*the florist's* — цветочный магазин.",
      "37": "*Chris's grandma* — бабушка Криса: это родные."
     },
     "why": "at the baker's, at the florist's, to Chris's — места. Chris's mum, Chris's grandma — родные.",
     "retry": {
      "task": "Нажми на все слова с 's, которые означают *место*: магазин, врача или чей-то дом.",
      "text": "Our family parties are always at Granny's. Today Mum is at the butcher's, and Dad is at the dentist's. Granny's sister Doris is helping me.",
      "ok": [
       6,
       12,
       18
      ],
      "notes": {
       "6": "*at Granny's* — у бабушки дома.",
       "12": "*the butcher's* — мясная лавка.",
       "18": "*the dentist's* — у зубного врача.",
       "19": "*Granny's sister* — сестра бабушки: это родные."
      },
      "why": "at Granny's, at the butcher's, at the dentist's — места. Granny's sister — родные."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Образец: Tom has got an uncle, Derek. → Derek is Tom's uncle.",
   "hint": "Хозяин с 's стоит перед словом родства: Tom's uncle. «У кого-то дома» — at Bob's, без house.",
   "items": [
    {
     "src": "Kate has got a cousin, Derek.",
     "task": "Derek is …",
     "answers": [
      "Derek is Kate's cousin."
     ],
     "why": "Двоюродный брат Кейт — *Kate's cousin*.",
     "wrong": [
      {
       "a": [
        "Derek is cousin Kate's.",
        "Derek is cousin of Kate."
       ],
       "why": "Хозяин с 's стоит *перед* словом родства: Kate's cousin."
      },
      {
       "a": [
        "Derek is Kate cousin."
       ],
       "why": "Нужен *'s*: Kate's cousin."
      }
     ],
     "other": "Начни так: Derek is Kate's …",
     "retry": {
      "src": "My mum has got a brother, Peter.",
      "task": "Peter is …",
      "answers": [
       "Peter is my mum's brother."
      ],
      "why": "Брат мамы — *my mum's brother*.",
      "wrong": [
       {
        "a": [
         "Peter is brother my mum's."
        ],
        "why": "Хозяин с 's стоит *перед* словом родства: my mum's brother."
       },
       {
        "a": [
         "Peter is my mum brother."
        ],
        "why": "Нужен *'s*: my mum's brother."
       }
      ],
      "other": "Начни так: Peter is my mum's …"
     }
    },
    {
     "src": "James has got a sister, Lucy.",
     "task": "Lucy is …",
     "answers": [
      "Lucy is James's sister.",
      "Lucy is James' sister."
     ],
     "why": "Имя на -s: *James's* или *James'* sister.",
     "wrong": [
      {
       "a": [
        "Lucy is Jame's sister."
       ],
       "why": "Имя James не режем: *James's* или *James'*."
      },
      {
       "a": [
        "Lucy is James sister."
       ],
       "why": "Нужен апостроф: James's sister."
      }
     ],
     "other": "Начни так: Lucy is James's …",
     "retry": {
      "src": "Doris has got a son, Max.",
      "task": "Max is …",
      "answers": [
       "Max is Doris's son.",
       "Max is Doris' son."
      ],
      "why": "Имя на -s: *Doris's* или *Doris'* son.",
      "wrong": [
       {
        "a": [
         "Max is Dori's son."
        ],
        "why": "Имя Doris не режем: *Doris's* или *Doris'*."
       },
       {
        "a": [
         "Max is Doris son."
        ],
        "why": "Нужен апостроф: Doris's son."
       }
      ],
      "other": "Начни так: Max is Doris's …"
     }
    },
    {
     "src": "I'm at Kate's house.",
     "task": "Скажи короче, без слова house.",
     "answers": [
      "I'm at Kate's.",
      "I am at Kate's."
     ],
     "why": "«У Кейт дома» — *at Kate's*: слово house не нужно.",
     "wrong": [
      {
       "a": [
        "I'm at Kate."
       ],
       "why": "Без *'s* непонятно, где ты. Нужно *at Kate's*."
      }
     ],
     "other": "Начни так: I'm at …",
     "retry": {
      "src": "We're at Granny's house.",
      "task": "Скажи короче, без слова house.",
      "answers": [
       "We're at Granny's.",
       "We are at Granny's."
      ],
      "why": "«У бабушки дома» — *at Granny's*: слово house не нужно.",
      "wrong": [
       {
        "a": [
         "We're at Granny."
        ],
        "why": "Без *'s* непонятно, где вы. Нужно *at Granny's*."
       }
      ],
      "other": "Начни так: We're at …"
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Хозяин с 's — перед словом родства. Место — at the baker's, at Bob's.",
   "items": [
    {
     "ru": "Мама в булочной.",
     "words": [
      "Mum",
      "is",
      "at",
      "the",
      "baker's"
     ],
     "extra": [
      "baker"
     ],
     "answer": "Mum is at the baker's.",
     "why": "Булочная — *at the baker's*.",
     "extraWhy": {
      "baker": "*baker* — пекарь. Магазин — *baker's*."
     },
     "wrong": [
      {
       "a": "Mum is the at baker's",
       "why": "Сначала at, потом the baker's."
      }
     ],
     "other": "Начни с Mum is at …",
     "retry": {
      "ru": "Папа у врача.",
      "words": [
       "Dad",
       "is",
       "at",
       "the",
       "doctor's"
      ],
      "extra": [
       "doctor"
      ],
      "answer": "Dad is at the doctor's.",
      "why": "У врача — *at the doctor's*.",
      "extraWhy": {
       "doctor": "*doctor* — врач. «У врача» — *at the doctor's*."
      },
      "wrong": [
       {
        "a": "Dad is the at doctor's",
        "why": "Сначала at, потом the doctor's."
       }
      ],
      "other": "Начни с Dad is at …"
     }
    },
    {
     "ru": "Лиза — двоюродная сестра Джеймса.",
     "words": [
      "Lisa",
      "is",
      "James's",
      "cousin"
     ],
     "answer": "Lisa is James's cousin.",
     "why": "Хозяин *James's* — перед словом cousin.",
     "wrong": [
      {
       "a": "Lisa is cousin James's",
       "why": "Хозяин с 's стоит *перед* словом родства: James's cousin."
      }
     ],
     "other": "Начни с Lisa is …",
     "retry": {
      "ru": "Том — сын Дорис.",
      "words": [
       "Tom",
       "is",
       "Doris's",
       "son"
      ],
      "answer": "Tom is Doris's son.",
      "why": "Хозяин *Doris's* — перед словом son.",
      "wrong": [
       {
        "a": "Tom is son Doris's",
        "why": "Хозяин с 's стоит *перед* словом родства: Doris's son."
       }
      ],
      "other": "Начни с Tom is …",
      "alt": [
       "Doris's son is Tom."
      ]
     },
     "alt": [
      "James's cousin is Lisa."
     ]
    },
    {
     "ru": "Давай встретимся у Боба.",
     "words": [
      "let's",
      "meet",
      "at",
      "Bob's"
     ],
     "answer": "Let's meet at Bob's.",
     "why": "«У Боба дома» — *at Bob's*.",
     "wrong": [
      {
       "a": "at Bob's let's meet",
       "why": "Предложение начинается с Let's."
      }
     ],
     "other": "Начни с Let's meet …",
     "retry": {
      "ru": "Давай пообедаем у бабушки.",
      "words": [
       "let's",
       "have",
       "lunch",
       "at",
       "Granny's"
      ],
      "answer": "Let's have lunch at Granny's.",
      "why": "«У бабушки дома» — *at Granny's*.",
      "wrong": [
       {
        "a": "at Granny's let's have lunch",
        "why": "Предложение начинается с Let's."
       }
      ],
      "other": "Начни с Let's have lunch …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "С 's говорят о магазинах, врачах и чьём-то доме. О парке, школе, кино — без 's: at the park.",
   "items": [
    {
     "q": "Где 's не нужен?",
     "cards": [
      {
       "t": "at the baker's",
       "why": "Верно: булочная — магазин."
      },
      {
       "t": "at the butcher's",
       "why": "Верно: мясная лавка — магазин."
      },
      {
       "t": "at the park's",
       "why": "Парк — не магазин и не чей-то дом: просто *at the park*.",
       "ok": true
      },
      {
       "t": "at Bob's",
       "why": "Верно: у Боба дома."
      },
      {
       "t": "at the dentist's",
       "why": "Верно: у зубного врача."
      }
     ],
     "why": "baker's, butcher's, Bob's, dentist's — магазин, дом, врач. А парк — at the park.",
     "retry": {
      "q": "Где 's не нужен?",
      "cards": [
       {
        "t": "at the chemist's",
        "why": "Верно: аптека."
       },
       {
        "t": "at Granny's",
        "why": "Верно: у бабушки дома."
       },
       {
        "t": "at the school's",
        "why": "Школа — не магазин и не чей-то дом: просто *at school*.",
        "ok": true
       },
       {
        "t": "at the florist's",
        "why": "Верно: цветочный магазин."
       },
       {
        "t": "at the doctor's",
        "why": "Верно: у врача."
       }
      ],
      "why": "chemist's, Granny's, florist's, doctor's — магазин, дом, врач. А школа — at school."
     }
    },
    {
     "q": "Где ошибка?",
     "cards": [
      {
       "t": "James's sister",
       "why": "Верно: имя на -s + 's."
      },
      {
       "t": "James' sister",
       "why": "Верно: имя на -s + только апостроф."
      },
      {
       "t": "Jame's sister",
       "why": "Имя James нельзя резать: *James's* или *James'*.",
       "ok": true
      },
      {
       "t": "Tom's sister",
       "why": "Верно: Tom + 's."
      }
     ],
     "why": "Имя на -s получает 's или только ', но само имя не меняется.",
     "retry": {
      "q": "Где ошибка?",
      "cards": [
       {
        "t": "Doris's hat",
        "why": "Верно: имя на -s + 's."
       },
       {
        "t": "Doris' hat",
        "why": "Верно: имя на -s + только апостроф."
       },
       {
        "t": "Dori's hat",
        "why": "Имя Doris нельзя резать: *Doris's* или *Doris'*.",
        "ok": true
       },
       {
        "t": "Kate's hat",
        "why": "Верно: Kate + 's."
       }
      ],
      "why": "Имя на -s получает 's или только ', но само имя не меняется."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Родные: Tom's uncle. Магазин: at the baker's. Чей-то дом: at Bob's. Имя на -s: James's или James'.",
   "items": [
    {
     "s": "I buy meat at the butcher.",
     "bad": 5,
     "fix": [
      "butcher's"
     ],
     "why": "Мясная лавка — *the butcher's*.",
     "wrong": [
      {
       "a": [
        "butchers'",
        "butchers"
       ],
       "why": "Мясник один: *butcher's*."
      }
     ],
     "retry": {
      "s": "Mum buys bread at the baker.",
      "bad": 5,
      "fix": [
       "baker's"
      ],
      "why": "Булочная — *the baker's*.",
      "wrong": [
       {
        "a": [
         "bakers'",
         "bakers"
        ],
        "why": "Пекарь один: *baker's*."
       }
      ]
     }
    },
    {
     "s": "This is Doris hat.",
     "bad": 2,
     "fix": [
      "Doris's",
      "Doris'"
     ],
     "why": "Нужен знак «чей»: *Doris's* или *Doris'* hat.",
     "wrong": [
      {
       "a": [
        "Dori's",
        "Doriss'"
       ],
       "why": "Имя Doris не меняем: *Doris's* или *Doris'*."
      }
     ],
     "retry": {
      "s": "Where is James bag?",
      "bad": 2,
      "fix": [
       "James's",
       "James'"
      ],
      "why": "Нужен знак «чей»: *James's* или *James'* bag.",
      "wrong": [
       {
        "a": [
         "Jame's",
         "Jamess'"
        ],
        "why": "Имя James не меняем: *James's* или *James'*."
       }
      ]
     }
    },
    {
     "s": "We're staying at Granny tonight.",
     "bad": 3,
     "fix": [
      "Granny's"
     ],
     "why": "«У бабушки дома» — *at Granny's*.",
     "wrong": [
      {
       "a": [
        "Grannys'",
        "Grannys"
       ],
       "why": "Бабушка одна: *Granny's*."
      }
     ],
     "retry": {
      "s": "Let's play games at Chris tonight.",
      "bad": 4,
      "fix": [
       "Chris's",
       "Chris'"
      ],
      "why": "«У Криса дома» — *at Chris's* (или Chris').",
      "wrong": [
       {
        "a": [
         "Chri's",
         "Chriss'"
        ],
        "why": "Имя Chris не меняем: *Chris's* или *Chris'*."
       }
      ]
     }
    }
   ]
  }
 ]
};
