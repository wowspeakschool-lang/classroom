/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-possessive-adjectives",
 "grade": 5,
 "group": "10+",
 "module": "Module 3 · My home, my castle",
 "topic": "Possessive adjectives",
 "title": "Possessive adjectives: my, your, his, her, its, our, their",
 "memo": {
  "rule": "Чтобы сказать, *чей* предмет или *кто кому* кем приходится, ставим перед словом {b:my, your, his, her, its, our, their}.",
  "table": {
   "head": [
    "Кто",
    "Чей",
    "Пример"
   ],
   "rows": [
    [
     "I — я",
     "{b:my} — мой",
     "{b:my} room\nмоя комната"
    ],
    [
     "you — ты",
     "{b:your} — твой",
     "{b:your} bed\nтвоя кровать"
    ],
    [
     "he — он",
     "{b:his} — его",
     "{b:his} desk\nего стол"
    ],
    [
     "she — она",
     "{b:her} — её",
     "{b:her} wardrobe\nеё шкаф"
    ],
    [
     "it — оно\n(предмет)",
     "{b:its} — его, её",
     "The house is old.\n{b:Its} garden is big.\nУ него большой сад."
    ],
    [
     "we — мы",
     "{b:our} — наш",
     "{b:our} house\nнаш дом"
    ],
    [
     "you — вы",
     "{b:your} — ваш",
     "{b:your} flat\nваша квартира"
    ],
    [
     "they — они",
     "{b:their} — их",
     "{b:their} kitchen\nих кухня"
    ]
   ]
  },
  "tables": [
   {
    "title": "По-русски можно без «мой», по-английски — нельзя",
    "head": [
     "По-русски",
     "По-английски"
    ],
    "rows": [
     [
      "Вымой руки!",
      "Wash {b:your} hands!"
     ],
     [
      "Надень куртку.",
      "Put on {b:your} jacket."
     ],
     [
      "Мама на кухне.",
      "{b:My} mum is in the kitchen."
     ],
     [
      "Том в {p:своей} комнате.",
      "Tom is in {b:his} room."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Wash hands!",
    "good": "Wash your hands!",
    "why": "С частями тела — *your*, *my*…"
   },
   {
    "bad": "Ann and his brother",
    "good": "Ann and her brother",
    "why": "Энн — она → *her*."
   },
   {
    "bad": "The house is big. It's garden is nice.",
    "good": "The house is big. Its garden is nice.",
    "why": "«Его» (о доме) — *its*, без апострофа."
   }
  ],
  "remember": "Смотри на *хозяина*, а не на предмет: брат Энн — {b:her} brother, мама Тома — {b:his} mum. «Свой» — тоже по хозяину: my, his, her…",
  "note": "Не путай: {b:its} — «его, её» (о предмете), *it's* = it is.",
  "examples": [
   {
    "en": "This is my bedroom.",
    "ru": "Это моя спальня."
   },
   {
    "en": "Peter is her father.",
    "ru": "Питер — её папа."
   },
   {
    "en": "Our flat is on the second floor.",
    "ru": "Наша квартира на втором этаже."
   },
   {
    "en": "Raise your hands, please.",
    "ru": "Поднимите руки, пожалуйста."
   },
   {
    "en": "The house is old, but its garden is lovely.",
    "ru": "Дом старый, но сад у него чудесный."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Кто — чей?",
   "say": "Соедини: кто хозяин и какое слово ставим перед его вещью.",
   "hint": "I → *my*, you → *your*, he → *his*, she → *her*, it → *its*, we → *our*, they → *their*. Смотри, кто хозяин: он — his, она — her.",
   "items": [
    {
     "pairs": [
      {
       "l": "I",
       "r": "my",
       "why": "I → *my* (мой)."
      },
      {
       "l": "Tom",
       "r": "his",
       "why": "Том — он → *his* (его)."
      },
      {
       "l": "Ann",
       "r": "her",
       "why": "Энн — она → *her* (её)."
      },
      {
       "l": "the house",
       "r": "its",
       "why": "Дом — it → *its*."
      },
      {
       "l": "Ann and I",
       "r": "our",
       "why": "Энн и я — мы → *our* (наш)."
      },
      {
       "l": "Tom and Ann",
       "r": "their",
       "why": "Том и Энн — они → *their* (их)."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I",
        "r": "my",
        "why": "I → *my* (мой)."
       },
       {
        "l": "my dad",
        "r": "his",
        "why": "Папа — он → *his* (его)."
       },
       {
        "l": "my sister",
        "r": "her",
        "why": "Сестра — она → *her* (её)."
       },
       {
        "l": "the school",
        "r": "its",
        "why": "Школа — it → *its*."
       },
       {
        "l": "my brother and I",
        "r": "our",
        "why": "Брат и я — мы → *our* (наш)."
       },
       {
        "l": "my parents",
        "r": "their",
        "why": "Родители — они → *their* (их)."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужное слово",
   "hint": "I → *my*, you → *your*, he → *his*, she → *her*, it → *its*, we → *our*, they → *their*. Смотри, кто хозяин: он — his, она — her.",
   "items": [
    {
     "q": "This is Ann and ___ brother Sam.",
     "opts": [
      {
       "t": "her",
       "ok": true,
       "why": "Брат Энн, а Энн — она → *her* brother."
      },
      {
       "t": "his",
       "why": "Смотри на хозяина, а не на брата: Энн — она → *her*."
      },
      {
       "t": "its",
       "why": "*its* — о предмете. Энн — она → *her*."
      }
     ],
     "retry": {
      "q": "This is Tom and ___ sister Lucy.",
      "opts": [
       {
        "t": "his",
        "ok": true,
        "why": "Сестра Тома, а Том — он → *his* sister."
       },
       {
        "t": "her",
        "why": "Смотри на хозяина, а не на сестру: Том — он → *his*."
       },
       {
        "t": "its",
        "why": "*its* — о предмете. Том — он → *his*."
       }
      ]
     }
    },
    {
     "q": "Kate is in ___ bedroom.",
     "opts": [
      {
       "t": "her",
       "ok": true,
       "why": "Кейт — она → *her* bedroom."
      },
      {
       "t": "his",
       "why": "*his* — «его». Кейт — она → *her*."
      },
      {
       "t": "their",
       "why": "*their* — «их». Кейт одна → *her*."
      }
     ],
     "retry": {
      "q": "Tom is in ___ bedroom.",
      "opts": [
       {
        "t": "his",
        "ok": true,
        "why": "Том — он → *his* bedroom."
       },
       {
        "t": "her",
        "why": "*her* — «её». Том — он → *his*."
       },
       {
        "t": "their",
        "why": "*their* — «их». Том один → *his*."
       }
      ]
     }
    },
    {
     "q": "Our house is big. ___ garden is lovely too.",
     "opts": [
      {
       "t": "Its",
       "ok": true,
       "why": "Сад у дома, а дом — it → *Its* garden."
      },
      {
       "t": "It's",
       "why": "*It's* = it is («он есть»). «Его сад» — *Its* garden."
      },
      {
       "t": "His",
       "why": "*His* — о человеке (он). Дом — it → *Its*."
      }
     ],
     "retry": {
      "q": "The flat is small, but ___ kitchen is big.",
      "opts": [
       {
        "t": "its",
        "ok": true,
        "why": "Кухня в квартире, а квартира — it → *its* kitchen."
       },
       {
        "t": "it's",
        "why": "*it's* = it is («она есть»). «Её кухня» (о квартире) — *its* kitchen."
       },
       {
        "t": "her",
        "why": "*her* — о человеке (она). Квартира — it → *its*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новая квартира",
   "say": "Выбери слово в каждой реплике с пропуском.",
   "hint": "I → *my*, you → *your*, he → *his*, she → *her*, it → *its*, we → *our*, they → *their*. Смотри, кто хозяин: он — his, она — her. Не путай: their — «их», there — «там»; its — «его», it's = it is.",
   "items": [
    {
     "names": [
      "Jack",
      "Ann"
     ],
     "scene": "Энн переехала. Джек пришёл к ней в гости.",
     "lines": [
      {
       "who": 0,
       "t": "Is this ___ new flat, Ann?",
       "opts": [
        {
         "t": "your",
         "ok": true,
         "why": "Джек спрашивает Энн (ты) → *your* flat."
        },
        {
         "t": "you",
         "why": "*you* — «ты». «Твоя квартира» — *your* flat."
        },
        {
         "t": "my",
         "why": "*my* — «моя». Джек спрашивает про квартиру Энн → *your*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, it is! And this is ___ room.",
       "opts": [
        {
         "t": "my",
         "ok": true,
         "why": "Энн говорит о себе → *my* room."
        },
        {
         "t": "me",
         "why": "*me* — «меня, мне». «Моя комната» — *my* room."
        },
        {
         "t": "I",
         "why": "*I* — «я». «Моя комната» — *my* room."
        }
       ]
      },
      {
       "who": 0,
       "t": "It's nice! Where are ___ parents?",
       "opts": [
        {
         "t": "your",
         "ok": true,
         "why": "Джек спрашивает про родителей Энн → *your* parents."
        },
        {
         "t": "you",
         "why": "*you* — «ты». «Твои родители» — *your* parents."
        },
        {
         "t": "their",
         "why": "*their* — «их». Джек говорит с Энн про её родителей → *your*."
        }
       ]
      },
      {
       "who": 1,
       "t": "They're in ___ bedroom.",
       "opts": [
        {
         "t": "their",
         "ok": true,
         "why": "Спальня родителей — они → *their* bedroom."
        },
        {
         "t": "there",
         "why": "*there* — «там». «Их спальня» — *their* bedroom."
        },
        {
         "t": "they",
         "why": "*they* — «они». «Их спальня» — *their* bedroom."
        }
       ]
      },
      {
       "who": 0,
       "t": "Your flat is great! ___ windows are so big!",
       "opts": [
        {
         "t": "Its",
         "ok": true,
         "why": "Окна квартиры, квартира — it → *Its* windows."
        },
        {
         "t": "It's",
         "why": "*It's* = it is. «Её окна» (о квартире) — *Its* windows, без апострофа."
        },
        {
         "t": "His",
         "why": "*His* — о человеке (он). Квартира — it → *Its*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, I love it!"
      }
     ],
     "why": "my — мой, your — твой, their — их, its — его, её (о предмете).",
     "retry": {
      "names": [
       "Sam",
       "Kate"
      ],
      "scene": "Кейт переехала. Сэм пришёл к ней в гости.",
      "lines": [
       {
        "who": 0,
        "t": "Is this ___ new house, Kate?",
        "opts": [
         {
          "t": "your",
          "ok": true,
          "why": "Сэм спрашивает Кейт (ты) → *your* house."
         },
         {
          "t": "you",
          "why": "*you* — «ты». «Твой дом» — *your* house."
         },
         {
          "t": "my",
          "why": "*my* — «мой». Сэм спрашивает про дом Кейт → *your*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, it is! And this is ___ bedroom.",
        "opts": [
         {
          "t": "my",
          "ok": true,
          "why": "Кейт говорит о себе → *my* bedroom."
         },
         {
          "t": "me",
          "why": "*me* — «меня, мне». «Моя спальня» — *my* bedroom."
         },
         {
          "t": "I",
          "why": "*I* — «я». «Моя спальня» — *my* bedroom."
         }
        ]
       },
       {
        "who": 0,
        "t": "Cool! Where are ___ brothers?",
        "opts": [
         {
          "t": "your",
          "ok": true,
          "why": "Сэм спрашивает про братьев Кейт → *your* brothers."
         },
         {
          "t": "you",
          "why": "*you* — «ты». «Твои братья» — *your* brothers."
         },
         {
          "t": "their",
          "why": "*their* — «их». Сэм говорит с Кейт про её братьев → *your*."
         }
        ]
       },
       {
        "who": 1,
        "t": "They're in ___ room upstairs.",
        "opts": [
         {
          "t": "their",
          "ok": true,
          "why": "Комната братьев — они → *their* room."
         },
         {
          "t": "there",
          "why": "*there* — «там». «Их комната» — *their* room."
         },
         {
          "t": "they",
          "why": "*they* — «они». «Их комната» — *their* room."
         }
        ]
       },
       {
        "who": 0,
        "t": "Your house is great! ___ garden is so big!",
        "opts": [
         {
          "t": "Its",
          "ok": true,
          "why": "Сад у дома, дом — it → *Its* garden."
         },
         {
          "t": "It's",
          "why": "*It's* = it is. «Его сад» (о доме) — *Its* garden, без апострофа."
         },
         {
          "t": "His",
          "why": "*His* — о человеке (он). Дом — it → *Its*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, I love it!"
       }
      ],
      "why": "my — мой, your — твой, their — их, its — его, её (о предмете)."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши my, your, his, her…",
   "say": "По-русски здесь можно сказать без «твой», «его». По-английски — нельзя.",
   "hint": "С частями тела, одеждой и родственниками в английском всегда нужно *my, your, his, her…*",
   "items": [
    {
     "q": "Wash ___ hands, children!",
     "answers": [
      "your"
     ],
     "why": "Обращаемся к детям (вы) → *your* hands.",
     "wrong": [
      {
       "a": [
        "the"
       ],
       "why": "По-английски с частями тела — не the, а *your*: Wash your hands."
      },
      {
       "a": [
        "their"
       ],
       "why": "*their* — «их». Мы говорим с детьми (вы) → *your*."
      },
      {
       "a": [
        "you"
       ],
       "why": "*you* — «вы». «Ваши руки» — *your* hands."
      }
     ],
     "other": "Руки — чьи? Ваши → *your*.",
     "retry": {
      "q": "Raise ___ hands, children!",
      "answers": [
       "your"
      ],
      "why": "Обращаемся к детям (вы) → *your* hands.",
      "wrong": [
       {
        "a": [
         "the"
        ],
        "why": "По-английски с частями тела — не the, а *your*: Raise your hands."
       },
       {
        "a": [
         "their"
        ],
        "why": "*their* — «их». Мы говорим с детьми (вы) → *your*."
       },
       {
        "a": [
         "you"
        ],
        "why": "*you* — «вы». «Ваши руки» — *your* hands."
       }
      ],
      "other": "Руки — чьи? Ваши → *your*."
     }
    },
    {
     "q": "Tom, put on ___ coat. It's cold!",
     "answers": [
      "your"
     ],
     "why": "Обращаемся к Тому (ты) → *your* coat.",
     "wrong": [
      {
       "a": [
        "the"
       ],
       "why": "С одеждой — не the, а *your*: put on your coat."
      },
      {
       "a": [
        "his"
       ],
       "why": "Мы говорим с Томом, а не о нём → *your*."
      },
      {
       "a": [
        "you"
       ],
       "why": "*you* — «ты». «Твоё пальто» — *your* coat."
      }
     ],
     "other": "Пальто — чьё? Твоё → *your*.",
     "retry": {
      "q": "Kate, take off ___ shoes, please.",
      "answers": [
       "your"
      ],
      "why": "Обращаемся к Кейт (ты) → *your* shoes.",
      "wrong": [
       {
        "a": [
         "the"
        ],
        "why": "С одеждой — не the, а *your*: take off your shoes."
       },
       {
        "a": [
         "her"
        ],
        "why": "Мы говорим с Кейт, а не о ней → *your*."
       },
       {
        "a": [
         "you"
        ],
        "why": "*you* — «ты». «Твои туфли» — *your* shoes."
       }
      ],
      "other": "Туфли — чьи? Твои → *your*."
     }
    },
    {
     "q": "Sam is in the garden with ___ dad.",
     "answers": [
      "his"
     ],
     "why": "Папа Сэма, Сэм — он → *his* dad.",
     "wrong": [
      {
       "a": [
        "the"
       ],
       "why": "С родственниками — не the, а *his*: with his dad."
      },
      {
       "a": [
        "her"
       ],
       "why": "*her* — «её». Сэм — он → *his*."
      },
      {
       "a": [
        "him"
       ],
       "why": "*him* — «его, ему» (кого?). «Его папа» — *his* dad."
      }
     ],
     "other": "Чей папа? Сэма → *his*.",
     "retry": {
      "q": "Lucy is in the kitchen with ___ mum.",
      "answers": [
       "her"
      ],
      "why": "Мама Люси, Люси — она → *her* mum.",
      "wrong": [
       {
        "a": [
         "the"
        ],
        "why": "С родственниками — не the, а *her*: with her mum."
       },
       {
        "a": [
         "his"
        ],
        "why": "*his* — «его». Люси — она → *her*."
       },
       {
        "a": [
         "she"
        ],
        "why": "*she* — «она». «Её мама» — *her* mum."
       }
      ],
      "other": "Чья мама? Люси → *her*."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "his, her или its?",
   "say": "Кто хозяин? Разложи по столбикам.",
   "hint": "Хозяин — мальчик, мужчина → *his*; девочка, женщина → *her*; дом, комната, школа → *its*.",
   "items": [
    {
     "cols": [
      "*his*",
      "*her*",
      "*its*"
     ],
     "why": "Хозяин он — his, она — her, предмет — its.",
     "cards": [
      {
       "t": "Tom → … bike",
       "c": 0,
       "why": "Том — он → *his* bike."
      },
      {
       "t": "my dad → … car",
       "c": 0,
       "why": "Папа — он → *his* car."
      },
      {
       "t": "Ann → … dress",
       "c": 1,
       "why": "Энн — она → *her* dress."
      },
      {
       "t": "my aunt → … flat",
       "c": 1,
       "why": "Тётя — она → *her* flat."
      },
      {
       "t": "the house → … garden",
       "c": 2,
       "why": "Дом — it → *its* garden."
      },
      {
       "t": "the room → … window",
       "c": 2,
       "why": "Комната — it → *its* window."
      }
     ],
     "retry": {
      "cols": [
       "*his*",
       "*her*",
       "*its*"
      ],
      "why": "Хозяин он — his, она — her, предмет — its.",
      "cards": [
       {
        "t": "Sam → … desk",
        "c": 0,
        "why": "Сэм — он → *his* desk."
       },
       {
        "t": "Mr Brown → … sofa",
        "c": 0,
        "why": "Мистер Браун — он → *his* sofa."
       },
       {
        "t": "Kate → … room",
        "c": 1,
        "why": "Кейт — она → *her* room."
       },
       {
        "t": "my grandma → … armchair",
        "c": 1,
        "why": "Бабушка — она → *her* armchair."
       },
       {
        "t": "the flat → … kitchen",
        "c": 2,
        "why": "Квартира — it → *its* kitchen."
       },
       {
        "t": "the school → … library",
        "c": 2,
        "why": "Школа — it → *its* library."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи то же о другом",
   "say": "Перепиши предложение, начав со слова в задании.",
   "hint": "Меняется и первое слово, и слово «чей»: I … my → he … *his*, she … *her*; we … our → they … *their*.",
   "items": [
    {
     "src": "I'm in my room.",
     "task": "Начни с He",
     "answers": [
      "He's in his room.",
      "He is in his room."
     ],
     "why": "He → *his* room.",
     "wrong": [
      {
       "a": [
        "He's in my room.",
        "He is in my room."
       ],
       "why": "Комната его, а не моя → *his* room."
      },
      {
       "a": [
        "He's in her room.",
        "He is in her room."
       ],
       "why": "*her* — «её». He → *his*."
      },
      {
       "a": [
        "He's in he room.",
        "He is in he room.",
        "He's in him room."
       ],
       "why": "«Его комната» — *his* room."
      }
     ],
     "other": "He is in *his* room.",
     "retry": {
      "src": "I'm with my mum.",
      "task": "Начни с She",
      "answers": [
       "She's with her mum.",
       "She is with her mum."
      ],
      "why": "She → *her* mum.",
      "wrong": [
       {
        "a": [
         "She's with my mum.",
         "She is with my mum."
        ],
        "why": "Мама её, а не моя → *her* mum."
       },
       {
        "a": [
         "She's with his mum.",
         "She is with his mum."
        ],
        "why": "*his* — «его». She → *her*."
       },
       {
        "a": [
         "She's with she mum.",
         "She is with she mum."
        ],
        "why": "«Её мама» — *her* mum."
       }
      ],
      "other": "She is with *her* mum."
     }
    },
    {
     "src": "We're in our garden.",
     "task": "Начни с They",
     "answers": [
      "They're in their garden.",
      "They are in their garden."
     ],
     "why": "They → *their* garden.",
     "wrong": [
      {
       "a": [
        "They're in our garden.",
        "They are in our garden."
       ],
       "why": "Сад их, а не наш → *their* garden."
      },
      {
       "a": [
        "They're in there garden.",
        "They are in there garden."
       ],
       "why": "*there* — «там». «Их сад» — *their* garden."
      },
      {
       "a": [
        "They're in they garden.",
        "They are in they garden."
       ],
       "why": "«Их сад» — *their* garden."
      }
     ],
     "other": "They are in *their* garden.",
     "retry": {
      "src": "We're in our kitchen.",
      "task": "Начни с They",
      "answers": [
       "They're in their kitchen.",
       "They are in their kitchen."
      ],
      "why": "They → *their* kitchen.",
      "wrong": [
       {
        "a": [
         "They're in our kitchen.",
         "They are in our kitchen."
        ],
        "why": "Кухня их, а не наша → *their* kitchen."
       },
       {
        "a": [
         "They're in there kitchen.",
         "They are in there kitchen."
        ],
        "why": "*there* — «там». «Их кухня» — *their* kitchen."
       },
       {
        "a": [
         "They're in they kitchen.",
         "They are in they kitchen."
        ],
        "why": "«Их кухня» — *their* kitchen."
       }
      ],
      "other": "They are in *their* kitchen."
     }
    },
    {
     "src": "Sam is with his dog.",
     "task": "Начни с Ann",
     "answers": [
      "Ann is with her dog.",
      "Ann's with her dog."
     ],
     "why": "Энн — она → *her* dog.",
     "wrong": [
      {
       "a": [
        "Ann is with his dog.",
        "Ann's with his dog."
       ],
       "why": "Собака теперь Энн, а Энн — она → *her* dog."
      },
      {
       "a": [
        "Ann is with its dog.",
        "Ann's with its dog."
       ],
       "why": "*its* — о предмете. Энн — она → *her*."
      }
     ],
     "other": "Ann is with *her* dog.",
     "retry": {
      "src": "Kate is in her bedroom.",
      "task": "Начни с Tom",
      "answers": [
       "Tom is in his bedroom.",
       "Tom's in his bedroom."
      ],
      "why": "Том — он → *his* bedroom.",
      "wrong": [
       {
        "a": [
         "Tom is in her bedroom.",
         "Tom's in her bedroom."
        ],
        "why": "Спальня теперь Тома, а Том — он → *his* bedroom."
       },
       {
        "a": [
         "Tom is in its bedroom.",
         "Tom's in its bedroom."
        ],
        "why": "*its* — о предмете. Том — он → *his*."
       }
      ],
      "other": "Tom is in *his* bedroom."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди слова «чей?»",
   "hint": "Нужны слова my, your, his, her, its, our, their. it's = it is — не «чей».",
   "items": [
    {
     "task": "Нажми на все слова, которые отвечают на вопрос «чей?».",
     "text": "This is my house. Our living room is big. My brother is in his room. The room is small, but its window is big.",
     "ok": [
      2,
      4,
      9,
      13,
      20
     ],
     "notes": {
      "0": "*This* — «это», а не «чей».",
      "3": "*house* — сам предмет. «Чей?» — my.",
      "10": "*brother* — кто. «Чей?» — My.",
      "6": "*room* — сам предмет. «Чья?» — Our.",
      "21": "*window* — сам предмет. «Чьё?» — its."
     },
     "why": "my, Our, My, his, its.",
     "retry": {
      "task": "Нажми на все слова, которые отвечают на вопрос «чей?».",
      "text": "Our flat is small, but it's nice. My parents are in their bedroom. Your room is next to my room.",
      "ok": [
       0,
       7,
       11,
       13,
       18
      ],
      "notes": {
       "5": "*it's* = it is («она есть»), это не «чей».",
       "8": "*parents* — кто. «Чьи?» — My.",
       "1": "*flat* — сам предмет. «Чья?» — Our.",
       "12": "*bedroom* — сам предмет. «Чья?» — their.",
       "14": "*room* — сам предмет. «Чья?» — Your."
      },
      "why": "Our, My, their, Your, my."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или с ошибкой?",
   "hint": "Проверь, кто хозяин, и не пропущено ли my / your / his… перед частью тела или одеждой.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "This is Tom and his sister Ann.",
       "ok": true,
       "why": "Здесь всё верно: сестра Тома → *his* sister.",
       "brief": "Том — он → his."
      },
      {
       "s": "Look at Kate and his dog!",
       "ok": false,
       "why": "Кейт — она: Look at Kate and *her* dog!",
       "brief": "Кейт — she → her."
      },
      {
       "s": "Wash hands, please!",
       "ok": false,
       "why": "С частями тела нужно «чей»: Wash *your* hands, please!",
       "brief": "your hands."
      },
      {
       "s": "The house is old. Its windows are small.",
       "ok": true,
       "why": "Здесь всё верно: окна дома → *its* windows.",
       "brief": "дом — it → its."
      },
      {
       "s": "The flat is big. It's kitchen is new.",
       "ok": false,
       "why": "«Её кухня» (о квартире) — *its*, без апострофа: Its kitchen is new.",
       "brief": "its, не it's."
      }
     ],
     "why": "Хозяин он — his, она — her, предмет — its; с частями тела и одеждой — your, my…",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "Mr and Mrs Brown are in their kitchen.",
        "ok": true,
        "why": "Здесь всё верно: Брауны — они → *their* kitchen.",
        "brief": "они → their."
       },
       {
        "s": "Sam and her dad are at home.",
        "ok": false,
        "why": "Сэм — он: Sam and *his* dad are at home.",
        "brief": "Сэм — he → his."
       },
       {
        "s": "Put on coat, it's cold!",
        "ok": false,
        "why": "С одеждой нужно «чей»: Put on *your* coat, it's cold!",
        "brief": "your coat."
       },
       {
        "s": "Our school is old. Its library is new.",
        "ok": true,
        "why": "Здесь всё верно: библиотека школы → *its* library.",
        "brief": "школа — it → its."
       },
       {
        "s": "This is Lucy and her mum.",
        "ok": true,
        "why": "Здесь всё верно: мама Люси → *her* mum.",
        "brief": "Люси — she → her."
       }
      ],
      "why": "Хозяин он — his, она — her, предмет — its; с частями тела и одеждой — your, my…"
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "По-русски «чей» можно пропустить, а по-английски — нет. Лишнее слово не бери.",
   "items": [
    {
     "ru": "Вымойте руки, дети!",
     "words": [
      "wash",
      "your",
      "hands",
      "children"
     ],
     "extra": [
      "the"
     ],
     "answer": "Wash your hands, children!",
     "alt": [
      "Children, wash your hands!"
     ],
     "why": "По-английски с частями тела — *your*: Wash your hands.",
     "wrong": [
      {
       "a": "wash hands your children",
       "why": "*your* стоит перед словом hands: *your hands*."
      },
      {
       "a": "your hands wash children",
       "why": "Просьба начинается с глагола: *Wash your hands, children!*"
      }
     ],
     "extraWhy": {
      "the": "С частями тела — не the, а *your*."
     },
     "retry": {
      "ru": "Надень куртку, Том!",
      "words": [
       "put",
       "on",
       "your",
       "jacket",
       "Tom"
      ],
      "extra": [
       "the"
      ],
      "answer": "Put on your jacket, Tom!",
      "alt": [
       "Tom, put on your jacket!",
       "Put your jacket on, Tom!",
       "Tom, put your jacket on!"
      ],
      "why": "По-английски с одеждой — *your*: Put on your jacket.",
      "wrong": [
       {
        "a": "put on jacket your Tom",
        "why": "*your* стоит перед словом jacket: *your jacket*."
       },
       {
        "a": "your jacket put on Tom",
        "why": "Просьба начинается с глагола: *Put on your jacket, Tom!*"
       }
      ],
      "extraWhy": {
       "the": "С одеждой — не the, а *your*."
      }
     }
    },
    {
     "ru": "Питер — её папа.",
     "words": [
      "Peter",
      "is",
      "her",
      "father"
     ],
     "extra": [
      "his"
     ],
     "answer": "Peter is her father.",
     "why": "«её» → *her*: Peter is her father.",
     "wrong": [
      {
       "a": "her father is Peter",
       "why": "Так получится «Её папа — Питер». Нужно: *Peter is her father.*"
      },
      {
       "a": "Peter is father her",
       "why": "*her* стоит перед словом father: *her father*."
      }
     ],
     "extraWhy": {
      "his": "*his* — «его». «её» → *her*."
     },
     "retry": {
      "ru": "Энн — его сестра.",
      "words": [
       "Ann",
       "is",
       "his",
       "sister"
      ],
      "extra": [
       "her"
      ],
      "answer": "Ann is his sister.",
      "why": "«его» → *his*: Ann is his sister.",
      "wrong": [
       {
        "a": "his sister is Ann",
        "why": "Так получится «Его сестра — Энн». Нужно: *Ann is his sister.*"
       },
       {
        "a": "Ann is sister his",
        "why": "*his* стоит перед словом sister: *his sister*."
       }
      ],
      "extraWhy": {
       "her": "*her* — «её». «его» → *his*."
      }
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильное.",
   "hint": "I → *my*, you → *your*, he → *his*, she → *her*, it → *its*, we → *our*, they → *their*. Смотри, кто хозяин: он — his, она — her. its — без апострофа.",
   "items": [
    {
     "s": "Ann is with his mum.",
     "bad": 3,
     "fix": [
      "her"
     ],
     "why": "Мама Энн, Энн — она → *her* mum.",
     "wrong": [
      {
       "a": [
        "she"
       ],
       "why": "*she* — «она». «Её мама» — *her* mum."
      },
      {
       "a": [
        "its"
       ],
       "why": "*its* — о предмете. Энн — она → *her*."
      }
     ],
     "pick": {
      "4": "*mum* — верно. Ошибка в слове перед ним.",
      "0": "*Ann* — верно. Посмотри, чья мама."
     },
     "retry": {
      "s": "Tom is with her dad.",
      "bad": 3,
      "fix": [
       "his"
      ],
      "why": "Папа Тома, Том — он → *his* dad.",
      "wrong": [
       {
        "a": [
         "he",
         "him"
        ],
        "why": "«Его папа» — *his* dad."
       },
       {
        "a": [
         "its"
        ],
        "why": "*its* — о предмете. Том — он → *his*."
       }
      ],
      "pick": {
       "4": "*dad* — верно. Ошибка в слове перед ним.",
       "0": "*Tom* — верно. Посмотри, чей папа."
      }
     }
    },
    {
     "s": "The house is old, but it's garden is big.",
     "bad": 5,
     "fix": [
      "its"
     ],
     "why": "«Его сад» (о доме) — *its*, без апострофа.",
     "wrong": [
      {
       "a": [
        "his",
        "her"
       ],
       "why": "*his / her* — о людях. Дом — it → *its*."
      },
      {
       "a": [
        "it"
       ],
       "why": "*it* — «он, оно». «Его сад» — *its* garden."
      }
     ],
     "pick": {
      "6": "*garden* — верно. Ошибка в слове перед ним.",
      "3": "*old* — верно. Ищи ошибку во второй части."
     },
     "retry": {
      "s": "The flat is small, but it's kitchen is big.",
      "bad": 5,
      "fix": [
       "its"
      ],
      "why": "«Её кухня» (о квартире) — *its*, без апострофа.",
      "wrong": [
       {
        "a": [
         "his",
         "her"
        ],
        "why": "*his / her* — о людях. Квартира — it → *its*."
       },
       {
        "a": [
         "it"
        ],
        "why": "*it* — «она, оно». «Её кухня» — *its* kitchen."
       }
      ],
      "pick": {
       "6": "*kitchen* — верно. Ошибка в слове перед ним.",
       "3": "*small* — верно. Ищи ошибку во второй части."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "«Чей?» — my, your, his, her, its, our, their. I, he, she, it, we, they — «кто?».",
   "items": [
    {
     "q": "Три слова отвечают на вопрос «чей?». Какое лишнее?",
     "cards": [
      {
       "t": "my",
       "why": "*my* — «мой». Подходит."
      },
      {
       "t": "their",
       "why": "*their* — «их». Подходит."
      },
      {
       "t": "its",
       "why": "*its* — «его, её» (о предмете). Подходит."
      },
      {
       "t": "it's",
       "why": "*it's* = it is («оно есть»). Это не «чей».",
       "ok": true
      }
     ],
     "why": "my, their, its — «чей?»; it's = it is.",
     "retry": {
      "q": "Три слова отвечают на вопрос «чей?». Какое лишнее?",
      "cards": [
       {
        "t": "our",
        "why": "*our* — «наш». Подходит."
       },
       {
        "t": "his",
        "why": "*his* — «его». Подходит."
       },
       {
        "t": "her",
        "why": "*her* — «её». Подходит."
       },
       {
        "t": "he",
        "why": "*he* — «он», отвечает на вопрос «кто?». «Его» — his.",
        "ok": true
       }
      ],
      "why": "our, his, her — «чей?»; he — «кто?»."
     }
    }
   ]
  }
 ]
};
