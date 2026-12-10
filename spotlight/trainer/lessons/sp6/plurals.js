/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-plurals",
 "grade": 6,
 "group": "10+",
 "module": "Module 1 · Who's who?",
 "topic": "Plurals (regular)",
 "title": "Plurals: cars, buses, berries, knives, photos",
 "memo": {
  "rule": "Когда предметов *много*, к слову добавляем {o:s}. Но иногда окончание пишется по-другому — смотри, *на что кончается* слово.",
  "table": {
   "head": [
    "*Слово кончается на*",
    "*Что делаем*",
    "*Пример*"
   ],
   "rows": [
    [
     "почти все слова",
     "+ {o:s}",
     "car → car{o:s}\nмашины"
    ],
    [
     "-s, -ss, -sh,\n-ch, -x, -o",
     "+ {o:es}",
     "bus → bus{o:es}\nbox → box{o:es}\ntomato → tomato{o:es}"
    ],
    [
     "{p:но} photo, video",
     "+ {o:s}",
     "photo{o:s}, video{o:s}\nфотографии, видео"
    ],
    [
     "согласная + y",
     "y → {o:ies}",
     "berry → berr{o:ies}\nягоды"
    ],
    [
     "гласная + y\n(ay, ey, oy)",
     "+ {o:s}",
     "boy → boy{o:s}\nмальчики"
    ],
    [
     "-f, -fe",
     "→ {o:ves}",
     "leaf → lea{o:ves}\nknife → kni{o:ves}"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "two boxs",
    "good": "two boxes",
    "why": "После x — *es*."
   },
   {
    "bad": "three babys",
    "good": "three babies",
    "why": "Перед y согласная (b) — *ies*."
   },
   {
    "bad": "two knifes",
    "good": "two knives",
    "why": "fe → *ves*."
   }
  ],
  "remember": "photo → photo{o:s}, video → video{o:s} — без e! А tomato → tomato{o:es}, potato → potato{o:es}.",
  "note": "После s, sh, ch, x окончание -es слышно как [из]: buses, boxes, watches.",
  "examples": [
   {
    "en": "I've got two brothers and three cousins.",
    "ru": "У меня два брата и три двоюродных брата."
   },
   {
    "en": "There are lots of photos and videos on my phone.",
    "ru": "У меня в телефоне много фотографий и видео."
   },
   {
    "en": "We need some tomatoes and potatoes.",
    "ru": "Нам нужны помидоры и картошка."
   },
   {
    "en": "The knives are on the shelves.",
    "ru": "Ножи на полках."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "-s, -es или -ies?",
   "say": "Разложи слова: какое окончание у них будет во множественном числе?",
   "hint": "Обычно + *s*. После s, ss, sh, ch, x, o — + *es* (но photos, videos). Согласная + y → *ies*, гласная + y → + *s*. f, fe → *ves*.",
   "items": [
    {
     "cols": [
      "+ s",
      "+ es",
      "y → ies"
     ],
     "why": "Смотри на конец слова: s, sh, ch, x, o — es; согласная + y — ies; остальные, и гласная + y, — s.",
     "cards": [
      {
       "t": "car",
       "c": 0,
       "why": "car → *cars*: обычное слово, + s."
      },
      {
       "t": "bus",
       "c": 1,
       "why": "bus → *buses*: после s — es."
      },
      {
       "t": "berry",
       "c": 2,
       "why": "berry → *berries*: согласная r + y → ies."
      },
      {
       "t": "boy",
       "c": 0,
       "why": "boy → *boys*: гласная o + y — просто s."
      },
      {
       "t": "watch",
       "c": 1,
       "why": "watch → *watches*: после ch — es."
      },
      {
       "t": "family",
       "c": 2,
       "why": "family → *families*: согласная l + y → ies."
      }
     ],
     "retry": {
      "cols": [
       "+ s",
       "+ es",
       "y → ies"
      ],
      "why": "Смотри на конец слова: s, sh, ch, x, o — es; согласная + y — ies; остальные, и гласная + y, — s.",
      "cards": [
       {
        "t": "cousin",
        "c": 0,
        "why": "cousin → *cousins*: обычное слово, + s."
       },
       {
        "t": "dish",
        "c": 1,
        "why": "dish → *dishes*: после sh — es."
       },
       {
        "t": "city",
        "c": 2,
        "why": "city → *cities*: согласная t + y → ies."
       },
       {
        "t": "key",
        "c": 0,
        "why": "key → *keys*: гласная e + y — просто s."
       },
       {
        "t": "fox",
        "c": 1,
        "why": "fox → *foxes*: после x — es."
       },
       {
        "t": "baby",
        "c": 2,
        "why": "baby → *babies*: согласная b + y → ies."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Как пишется?",
   "hint": "Обычно + *s*. После s, ss, sh, ch, x, o — + *es* (но photos, videos). Согласная + y → *ies*, гласная + y → + *s*. f, fe → *ves*.",
   "items": [
    {
     "q": "My aunt has got two ___. They're twins.",
     "opts": [
      {
       "t": "babies",
       "why": "Перед y согласная b: y → *ies*: babies.",
       "ok": true
      },
      {
       "t": "babys",
       "why": "Перед y согласная (b), поэтому y → ies: *babies*."
      },
      {
       "t": "babyes",
       "why": "y меняется на i: *babies*, а не babyes."
      }
     ],
     "retry": {
      "q": "We visit lots of ___ in summer.",
      "opts": [
       {
        "t": "countries",
        "why": "Перед y согласная r: y → *ies*: countries.",
        "ok": true
       },
       {
        "t": "countrys",
        "why": "Перед y согласная (r), поэтому y → ies: *countries*."
       },
       {
        "t": "countryes",
        "why": "y меняется на i: *countries*, а не countryes."
       }
      ]
     }
    },
    {
     "q": "Where are my ___? I can't open the door!",
     "opts": [
      {
       "t": "keys",
       "why": "Перед y гласная e — просто + s: *keys*.",
       "ok": true
      },
      {
       "t": "keies",
       "why": "Перед y гласная (e) — y не меняется: *keys*."
      },
      {
       "t": "keyes",
       "why": "После y es не добавляем: *keys*."
      }
     ],
     "retry": {
      "q": "My little brother has got lots of ___.",
      "opts": [
       {
        "t": "toys",
        "why": "Перед y гласная o — просто + s: *toys*.",
        "ok": true
       },
       {
        "t": "toies",
        "why": "Перед y гласная (o) — y не меняется: *toys*."
       },
       {
        "t": "toyes",
        "why": "После y es не добавляем: *toys*."
       }
      ]
     }
    },
    {
     "q": "Look at these ___ of my family!",
     "opts": [
      {
       "t": "photos",
       "why": "photo — исключение: только + s: *photos*.",
       "ok": true
      },
      {
       "t": "photoes",
       "why": "photo — исключение: e не нужна, *photos*."
      },
      {
       "t": "photo",
       "why": "Фотографий много — нужно окончание: *photos*."
      }
     ],
     "retry": {
      "q": "My cousin makes funny ___ about his cat.",
      "opts": [
       {
        "t": "videos",
        "why": "video — исключение: только + s: *videos*.",
        "ok": true
       },
       {
        "t": "videoes",
        "why": "video — исключение: e не нужна, *videos*."
       },
       {
        "t": "video",
        "why": "Видео много — нужно окончание: *videos*."
       }
      ]
     }
    },
    {
     "q": "Can you put the ___ on the table, please?",
     "opts": [
      {
       "t": "knives",
       "why": "knife: fe → *ves*: knives.",
       "ok": true
      },
      {
       "t": "knifes",
       "why": "У слов на -fe окончание *ves*: knives."
      },
      {
       "t": "knifves",
       "why": "f уходит совсем: knife → *knives*."
      }
     ],
     "retry": {
      "q": "In autumn the ___ are yellow and red.",
      "opts": [
       {
        "t": "leaves",
        "why": "leaf: f → *ves*: leaves.",
        "ok": true
       },
       {
        "t": "leafs",
        "why": "У слов на -f окончание *ves*: leaves."
       },
       {
        "t": "leafes",
        "why": "f меняется на v: leaf → *leaves*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши слово во множественном числе",
   "say": "Впиши слово из скобок во множественном числе.",
   "hint": "Обычно + *s*. После s, ss, sh, ch, x, o — + *es* (но photos, videos). Согласная + y → *ies*, гласная + y → + *s*. f, fe → *ves*.",
   "items": [
    {
     "q": "There are two ___ near our school. (bus)",
     "answers": [
      "buses"
     ],
     "why": "После s — *es*: buses.",
     "wrong": [
      {
       "a": [
        "buss",
        "bus"
       ],
       "why": "После s добавляем *es*: buses."
      }
     ],
     "other": "Слово кончается на s. Что добавить?",
     "retry": {
      "q": "My sister has got five new ___. (dress)",
      "answers": [
       "dresses"
      ],
      "why": "После ss — *es*: dresses.",
      "wrong": [
       {
        "a": [
         "dresss",
         "dress"
        ],
        "why": "После ss добавляем *es*: dresses."
       }
      ],
      "other": "Слово кончается на ss. Что добавить?"
     }
    },
    {
     "q": "Mum, can we buy some ___? (strawberry)",
     "answers": [
      "strawberries"
     ],
     "why": "Перед y согласная r: y → *ies*: strawberries.",
     "wrong": [
      {
       "a": [
        "strawberrys"
       ],
       "why": "Перед y согласная — y → *ies*: strawberries."
      },
      {
       "a": [
        "strawberryes"
       ],
       "why": "y меняется на i: strawberries."
      }
     ],
     "other": "Перед y стоит согласная. Что происходит с y?",
     "retry": {
      "q": "We go to lots of birthday ___ in May. (party)",
      "answers": [
       "parties"
      ],
      "why": "Перед y согласная t: y → *ies*: parties.",
      "wrong": [
       {
        "a": [
         "partys"
        ],
        "why": "Перед y согласная — y → *ies*: parties."
       },
       {
        "a": [
         "partyes"
        ],
        "why": "y меняется на i: parties."
       }
      ],
      "other": "Перед y стоит согласная. Что происходит с y?"
     }
    },
    {
     "q": "Our books are on the ___. (shelf)",
     "answers": [
      "shelves"
     ],
     "why": "shelf: f → *ves*: shelves.",
     "wrong": [
      {
       "a": [
        "shelfs"
       ],
       "why": "У слов на -f окончание *ves*: shelves."
      },
      {
       "a": [
        "shelfes"
       ],
       "why": "f меняется на v: shelves."
      }
     ],
     "other": "Слово кончается на f. Что с ним происходит?",
     "retry": {
      "q": "My two uncles are at the party with their ___. (wife)",
      "answers": [
       "wives"
      ],
      "why": "wife: fe → *ves*: wives.",
      "wrong": [
       {
        "a": [
         "wifes"
        ],
        "why": "У слов на -fe окончание *ves*: wives."
       },
       {
        "a": [
         "wifves"
        ],
        "why": "f уходит совсем: wives."
       }
      ],
      "other": "Слово кончается на fe. Что с ним происходит?"
     }
    },
    {
     "q": "Grandma grows ___ in her garden. (potato)",
     "answers": [
      "potatoes"
     ],
     "why": "potato — после o + *es*: potatoes.",
     "wrong": [
      {
       "a": [
        "potatos"
       ],
       "why": "potato пишется с *es*: potatoes. Только -s — у photo, video."
      }
     ],
     "other": "Слово кончается на o. Это photo или video?",
     "retry": {
      "q": "We need four ___ for the salad. (tomato)",
      "answers": [
       "tomatoes"
      ],
      "why": "tomato — после o + *es*: tomatoes.",
      "wrong": [
       {
        "a": [
         "tomatos"
        ],
        "why": "tomato пишется с *es*: tomatoes. Только -s — у photo, video."
       }
      ],
      "other": "Слово кончается на o. Это photo или video?"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Пикник",
   "hint": "Обычно + *s*. После s, ss, sh, ch, x, o — + *es* (но photos, videos). Согласная + y → *ies*, гласная + y → + *s*. f, fe → *ves*.",
   "items": [
    {
     "names": [
      "Ben",
      "Mum"
     ],
     "scene": "Бен с мамой собирают корзину для семейного пикника.",
     "lines": [
      {
       "who": 0,
       "t": "Mum, have we got the ___?",
       "opts": [
        {
         "t": "sandwiches",
         "why": "После ch — *es*: sandwiches.",
         "ok": true
        },
        {
         "t": "sandwichs",
         "why": "После ch добавляем *es*: sandwiches."
        },
        {
         "t": "sandwichies",
         "why": "ies бывает только вместо y: sandwiches."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, and some ___ for the salad.",
       "opts": [
        {
         "t": "tomatoes",
         "why": "tomato — *es*: tomatoes.",
         "ok": true
        },
        {
         "t": "tomatos",
         "why": "tomato пишется с *es*. Только s — у photo, video."
        },
        {
         "t": "tomatoies",
         "why": "ies бывает только вместо y: tomatoes."
        }
       ]
      },
      {
       "who": 0,
       "t": "What about ___ and forks?",
       "opts": [
        {
         "t": "knives",
         "why": "knife: fe → *ves*: knives.",
         "ok": true
        },
        {
         "t": "knifes",
         "why": "У слов на -fe окончание *ves*: knives."
        },
        {
         "t": "knife",
         "why": "Ножей несколько — нужно окончание: knives."
        }
       ]
      },
      {
       "who": 1,
       "t": "They're in the bag. And take some ___ for Granny and Grandad.",
       "opts": [
        {
         "t": "cherries",
         "why": "Перед y согласная r: y → *ies*: cherries.",
         "ok": true
        },
        {
         "t": "cherrys",
         "why": "Перед y согласная — *ies*: cherries."
        },
        {
         "t": "cherryes",
         "why": "y меняется на i: cherries."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK! And I'm taking my phone. Let's take lots of ___!",
       "opts": [
        {
         "t": "photos",
         "why": "photo — исключение, только s: photos.",
         "ok": true
        },
        {
         "t": "photoes",
         "why": "photo — исключение: *photos*, без e."
        },
        {
         "t": "photies",
         "why": "ies бывает только вместо y: photos."
        }
       ]
      }
     ],
     "why": "sandwich — es, tomato — es, knife — ves, cherry — ies, photo — только s.",
     "retry": {
      "names": [
       "Lucy",
       "Dad"
      ],
      "scene": "Люси и папа убирают кухню после праздника.",
      "lines": [
       {
        "who": 0,
        "t": "Dad, where do the ___ go?",
        "opts": [
         {
          "t": "glasses",
          "why": "После ss — *es*: glasses.",
          "ok": true
         },
         {
          "t": "glasss",
          "why": "После ss добавляем *es*: glasses."
         },
         {
          "t": "glassies",
          "why": "ies бывает только вместо y: glasses."
         }
        ]
       },
       {
        "who": 1,
        "t": "On the top shelf. And the ___ go in the cupboard.",
        "opts": [
         {
          "t": "dishes",
          "why": "После sh — *es*: dishes.",
          "ok": true
         },
         {
          "t": "dishs",
          "why": "После sh добавляем *es*: dishes."
         },
         {
          "t": "dishies",
          "why": "ies бывает только вместо y: dishes."
         }
        ]
       },
       {
        "who": 0,
        "t": "What about these ___ of bread?",
        "opts": [
         {
          "t": "loaves",
          "why": "loaf: f → *ves*: loaves.",
          "ok": true
         },
         {
          "t": "loafs",
          "why": "У слов на -f окончание *ves*: loaves."
         },
         {
          "t": "loafes",
          "why": "f меняется на v: loaves."
         }
        ]
       },
       {
        "who": 1,
        "t": "Put them in the bread bin. And look — the ___ left their toys here!",
        "opts": [
         {
          "t": "babies",
          "why": "Перед y согласная b: y → *ies*: babies.",
          "ok": true
         },
         {
          "t": "babys",
          "why": "Перед y согласная — *ies*: babies."
         },
         {
          "t": "babyes",
          "why": "y меняется на i: babies."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK! And look, I've got lots of party ___ on my phone!",
        "opts": [
         {
          "t": "videos",
          "why": "video — исключение, только s: *videos*.",
          "ok": true
         },
         {
          "t": "videoes",
          "why": "video — исключение: *videos*, без e."
         },
         {
          "t": "video",
          "why": "Видео много — нужно окончание s: *videos*."
         }
        ]
       }
      ],
      "why": "glass — es, dish — es, loaf — ves, baby — ies, video — только s."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди слова с -es",
   "hint": "es добавляем после s, ss, sh, ch, x и в tomatoes, potatoes. photos, toys, boys — просто s.",
   "items": [
    {
     "task": "Нажми на все слова, к которым во множественном числе добавили *-es*.",
     "text": "In our garage there are two big boxes with old toys. There are also three photos of my grandparents and some old dresses. My cousins love the old watches there.",
     "ok": [
      7,
      22,
      28
     ],
     "notes": {
      "7": "*boxes* — после x + es.",
      "10": "*toys* — гласная + y, просто s.",
      "15": "*photos* — исключение, только s.",
      "22": "*dresses* — после ss + es.",
      "28": "*watches* — после ch + es."
     },
     "why": "es — после s, ss, sh, ch, x, o (кроме photo, video). toys, photos — просто s.",
     "retry": {
      "task": "Нажми на все слова, к которым во множественном числе добавили *-es*.",
      "text": "At the market Mum buys tomatoes and potatoes. I want some videos for the weekend. Dad needs new brushes for the garage, and Granny buys toys for the babies.",
      "ok": [
       5,
       7,
       18
      ],
      "notes": {
       "5": "*tomatoes* — после o + es.",
       "7": "*potatoes* — после o + es.",
       "11": "*videos* — исключение, только s.",
       "18": "*brushes* — после sh + es.",
       "25": "*toys* — гласная + y, просто s.",
       "28": "*babies* — тут не добавили -es, а заменили y на ies: baby → babies."
      },
      "why": "es — после s, ss, sh, ch, x, o (кроме photo, video). videos, toys — просто s, babies — y → ies."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Один — много",
   "hint": "Обычно + *s*. После s, ss, sh, ch, x, o — + *es* (но photos, videos). Согласная + y → *ies*, гласная + y → + *s*. f, fe → *ves*.",
   "items": [
    {
     "pairs": [
      {
       "l": "leaf",
       "r": "leaves",
       "why": "f → *ves*."
      },
      {
       "l": "city",
       "r": "cities",
       "why": "Согласная + y → *ies*."
      },
      {
       "l": "day",
       "r": "days",
       "why": "Гласная + y → просто *s*."
      },
      {
       "l": "glass",
       "r": "glasses",
       "why": "После ss → *es*."
      },
      {
       "l": "video",
       "r": "videos",
       "why": "video — исключение: только *s*."
      },
      {
       "l": "wife",
       "r": "wives",
       "why": "fe → *ves*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "wolf",
        "r": "wolves",
        "why": "f → *ves*."
       },
       {
        "l": "lady",
        "r": "ladies",
        "why": "Согласная + y → *ies*."
       },
       {
        "l": "monkey",
        "r": "monkeys",
        "why": "Гласная + y → просто *s*."
       },
       {
        "l": "bench",
        "r": "benches",
        "why": "После ch → *es*."
       },
       {
        "l": "photo",
        "r": "photos",
        "why": "photo — исключение: только *s*."
       },
       {
        "l": "knife",
        "r": "knives",
        "why": "fe → *ves*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Один → много",
   "say": "Образец: There is one box. → There are two boxes.",
   "hint": "Обычно + *s*. После s, ss, sh, ch, x, o — + *es* (но photos, videos). Согласная + y → *ies*, гласная + y → + *s*. f, fe → *ves*.",
   "items": [
    {
     "src": "There is one box.",
     "task": "There are two …",
     "answers": [
      "There are two boxes."
     ],
     "why": "После x — *es*: boxes.",
     "wrong": [
      {
       "a": [
        "There are two boxs."
       ],
       "why": "После x добавляем *es*: boxes."
      }
     ],
     "other": "Начни так: There are two …",
     "retry": {
      "src": "There is one fox.",
      "task": "There are two …",
      "answers": [
       "There are two foxes."
      ],
      "why": "После x — *es*: foxes.",
      "wrong": [
       {
        "a": [
         "There are two foxs."
        ],
        "why": "После x добавляем *es*: foxes."
       }
      ],
      "other": "Начни так: There are two …"
     }
    },
    {
     "src": "I've got one cousin in Spain.",
     "task": "I've got three …",
     "answers": [
      "I've got three cousins in Spain.",
      "I have got three cousins in Spain."
     ],
     "why": "Обычное слово — + *s*: cousins.",
     "wrong": [
      {
       "a": [
        "I've got three cousines in Spain."
       ],
       "why": "cousin кончается на n — просто + *s*: cousins."
      }
     ],
     "other": "Начни так: I've got three …",
     "retry": {
      "src": "I've got one uncle in Moscow.",
      "task": "I've got two …",
      "answers": [
       "I've got two uncles in Moscow.",
       "I have got two uncles in Moscow."
      ],
      "why": "Обычное слово — + *s*: uncles.",
      "wrong": [
       {
        "a": [
         "I've got two uncle in Moscow."
        ],
        "why": "Дядей двое — нужно окончание *s*: uncles."
       }
      ],
      "other": "Начни так: I've got two …"
     }
    },
    {
     "src": "This family lives in a big house.",
     "task": "These two …",
     "answers": [
      "These two families live in big houses.",
      "These two families live in a big house."
     ],
     "why": "family → *families* (согласная + y → ies), и глагол без s: live.",
     "wrong": [
      {
       "a": [
        "These two familys live in big houses.",
        "These two familys live in a big house."
       ],
       "why": "Перед y согласная — *ies*: families."
      },
      {
       "a": [
        "These two families lives in big houses.",
        "These two families lives in a big house."
       ],
       "why": "Семей много — глагол без s: *live*."
      }
     ],
     "other": "Начни так: These two families live …",
     "retry": {
      "src": "This baby has got a toy.",
      "task": "These two …",
      "answers": [
       "These two babies have got toys.",
       "These two babies have got a toy."
      ],
      "why": "baby → *babies* (согласная + y → ies), и has got → have got.",
      "wrong": [
       {
        "a": [
         "These two babys have got toys.",
         "These two babys have got a toy."
        ],
        "why": "Перед y согласная — *ies*: babies."
       },
       {
        "a": [
         "These two babies has got toys.",
         "These two babies has got a toy."
        ],
        "why": "Малышей двое — *have* got."
       }
      ],
      "other": "Начни так: These two babies have got …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "Обычно + *s*. После s, ss, sh, ch, x, o — + *es* (но photos, videos). Согласная + y → *ies*, гласная + y → + *s*. f, fe → *ves*.",
   "items": [
    {
     "q": "Правильно ли написано слово во множественном числе?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "two buses",
       "ok": true,
       "why": "Всё верно: после s — es.",
       "brief": "s → *es*."
      },
      {
       "s": "three photoes",
       "ok": false,
       "why": "photo — исключение: *photos*.",
       "brief": "Нужно *photos*."
      },
      {
       "s": "four boys",
       "ok": true,
       "why": "Всё верно: гласная + y — просто s.",
       "brief": "oy → *s*."
      },
      {
       "s": "two shelfs",
       "ok": false,
       "why": "f → ves: *shelves*.",
       "brief": "Нужно *shelves*."
      },
      {
       "s": "five citys",
       "ok": false,
       "why": "Согласная + y → ies: *cities*.",
       "brief": "Нужно *cities*."
      }
     ],
     "retry": {
      "q": "Правильно ли написано слово во множественном числе?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "two watches",
        "ok": true,
        "why": "Всё верно: после ch — es.",
        "brief": "ch → *es*."
       },
       {
        "s": "three videoes",
        "ok": false,
        "why": "video — исключение: *videos*.",
        "brief": "Нужно *videos*."
       },
       {
        "s": "four days",
        "ok": true,
        "why": "Всё верно: гласная + y — просто s.",
        "brief": "ay → *s*."
       },
       {
        "s": "two leafs",
        "ok": false,
        "why": "f → ves: *leaves*.",
        "brief": "Нужно *leaves*."
       },
       {
        "s": "five ladys",
        "ok": false,
        "why": "Согласная + y → ies: *ladies*.",
        "brief": "Нужно *ladies*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Обычно + *s*. После s, ss, sh, ch, x, o — + *es* (но photos, videos). Согласная + y → *ies*, гласная + y → + *s*. f, fe → *ves*.",
   "items": [
    {
     "q": "Какое слово пишется во множественном числе НЕ с -ies?",
     "cards": [
      {
       "t": "berry",
       "why": "berry → *berries*."
      },
      {
       "t": "city",
       "why": "city → *cities*."
      },
      {
       "t": "baby",
       "why": "baby → *babies*."
      },
      {
       "t": "toy",
       "why": "toy → *toys*: перед y гласная o, поэтому просто s.",
       "ok": true
      }
     ],
     "why": "Согласная + y → ies, гласная + y → просто s.",
     "retry": {
      "q": "Какое слово пишется во множественном числе НЕ с -ies?",
      "cards": [
       {
        "t": "party",
        "why": "party → *parties*."
       },
       {
        "t": "country",
        "why": "country → *countries*."
       },
       {
        "t": "family",
        "why": "family → *families*."
       },
       {
        "t": "key",
        "why": "key → *keys*: перед y гласная e, поэтому просто s.",
        "ok": true
       }
      ],
      "why": "Согласная + y → ies, гласная + y → просто s."
     }
    },
    {
     "q": "Какое слово пишется во множественном числе НЕ с -es?",
     "cards": [
      {
       "t": "tomato",
       "why": "tomato → *tomatoes*."
      },
      {
       "t": "potato",
       "why": "potato → *potatoes*."
      },
      {
       "t": "box",
       "why": "box → *boxes*."
      },
      {
       "t": "photo",
       "why": "photo → *photos*: исключение, только s.",
       "ok": true
      },
      {
       "t": "dish",
       "why": "dish → *dishes*."
      }
     ],
     "why": "После o, x, sh обычно es, но photo, video — только s.",
     "retry": {
      "q": "Какое слово пишется во множественном числе НЕ с -es?",
      "cards": [
       {
        "t": "bus",
        "why": "bus → *buses*."
       },
       {
        "t": "tomato",
        "why": "tomato → *tomatoes*."
       },
       {
        "t": "watch",
        "why": "watch → *watches*."
       },
       {
        "t": "video",
        "why": "video → *videos*: исключение, только s.",
        "ok": true
       },
       {
        "t": "brush",
        "why": "brush → *brushes*."
       }
      ],
      "why": "После s, o, ch, sh обычно es, но photo, video — только s."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Обычно + *s*. После s, ss, sh, ch, x, o — + *es* (но photos, videos). Согласная + y → *ies*, гласная + y → + *s*. f, fe → *ves*.",
   "items": [
    {
     "s": "In the zoo there are two bears and three foxs.",
     "bad": 9,
     "fix": [
      "foxes"
     ],
     "why": "После x — *es*: foxes.",
     "wrong": [
      {
       "a": [
        "foxies"
       ],
       "why": "ies — только вместо y: foxes."
      }
     ],
     "retry": {
      "s": "There are four benchs in the park.",
      "bad": 3,
      "fix": [
       "benches"
      ],
      "why": "После ch — *es*: benches.",
      "wrong": [
       {
        "a": [
         "benchies"
        ],
        "why": "ies — только вместо y: benches."
       }
      ]
     }
    },
    {
     "s": "We cut the bread with two sharp knifes.",
     "bad": 7,
     "fix": [
      "knives"
     ],
     "why": "knife: fe → *ves*: knives.",
     "wrong": [
      {
       "a": [
        "knifves",
        "knifs"
       ],
       "why": "f уходит совсем: knife → knives."
      }
     ],
     "retry": {
      "s": "My uncles and their wifes are here.",
      "bad": 4,
      "fix": [
       "wives"
      ],
      "why": "wife: fe → *ves*: wives.",
      "wrong": [
       {
        "a": [
         "wifves",
         "wifs"
        ],
        "why": "f уходит совсем: wife → wives."
       }
      ]
     }
    },
    {
     "s": "I've got lots of photoes of my family.",
     "bad": 4,
     "fix": [
      "photos"
     ],
     "why": "photo — исключение: *photos*.",
     "wrong": [
      {
       "a": [
        "photo"
       ],
       "why": "Фотографий много — нужно окончание s: photos."
      }
     ],
     "retry": {
      "s": "My brother watches lots of videoes.",
      "bad": 5,
      "fix": [
       "videos"
      ],
      "why": "video — исключение: *videos*.",
      "wrong": [
       {
        "a": [
         "video"
        ],
        "why": "Видео много — нужно окончание s: videos."
       }
      ]
     }
    }
   ]
  }
 ]
};
