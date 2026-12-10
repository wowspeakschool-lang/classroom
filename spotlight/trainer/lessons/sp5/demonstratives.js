/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-demonstratives",
 "grade": 5,
 "group": "10+",
 "module": "Module 2 · That's me!",
 "topic": "Demonstratives (this/that/these/those)",
 "title": "this / these, that / those: этот, эти, тот, те",
 "memo": {
  "rule": "*this* — «этот», *that* — «тот». Если предметов *много*, слово меняется: this → *these*, that → *those*.",
  "table": {
   "head": [
    "",
    "{b:Один}",
    "{o:Много}"
   ],
   "rows": [
    [
     "*этот / эти*\n(рядом)",
     "{b:This is} a stamp.\nЭто марка.",
     "{o:These are} stamp{o:s}.\nЭто марки."
    ],
    [
     "*тот / те*\n(подальше)",
     "{b:That is} a shell.\nВон то — ракушка.",
     "{o:Those are} shell{o:s}.\nВон те — ракушки."
    ]
   ]
  },
  "tables": [
   {
    "title": "Перед предметом",
    "head": [
     "",
     "{b:Один}",
     "{o:Много}"
    ],
    "rows": [
     [
      "*этот / эти*",
      "{b:this} doll\nэта кукла",
      "{o:these} doll{o:s}\nэти куклы"
     ],
     [
      "*тот / те*",
      "{b:that} coin\nта монета",
      "{o:those} coin{o:s}\nте монеты"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "This stamps are old.",
    "good": "These stamps are old.",
    "why": "Марок много — *these*."
   },
   {
    "bad": "These is my dolls.",
    "good": "These are my dolls.",
    "why": "С *these* — *are*."
   },
   {
    "bad": "Those box is big.",
    "good": "That box is big.",
    "why": "Коробка одна — *that*."
   }
  ],
  "remember": "{b:this} → {o:these}, {b:that} → {o:those}. С this / that — {b:is}, с these / those — {o:are}.",
  "note": "That is = That's. После these / those предмет всегда во множественном числе: those coin{o:s}.",
  "examples": [
   {
    "en": "This is my stamp collection.",
    "ru": "Это моя коллекция марок."
   },
   {
    "en": "These are old coins from England.",
    "ru": "Это старые монеты из Англии."
   },
   {
    "en": "Look at that shell! It's beautiful.",
    "ru": "Посмотри на ту ракушку! Она красивая."
   },
   {
    "en": "Those toy soldiers are very old.",
    "ru": "Вон те игрушечные солдатики очень старые."
   },
   {
    "en": "Is this your doll? — Yes, it is.",
    "ru": "Это твоя кукла? — Да."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужное слово",
   "say": "Подсказка по-русски — в скобках.",
   "hint": "Один предмет → *this* (этот) или *that* (тот). Много → *these* (эти) или *those* (те). С this / that — is, с these / those — are.",
   "items": [
    {
     "q": "___ stamps are from England. (Эти марки…)",
     "opts": [
      {
       "t": "These",
       "ok": true,
       "why": "«Эти» и марок много → *These*."
      },
      {
       "t": "This",
       "why": "*This* — для одного предмета. Марок много → *These*."
      },
      {
       "t": "Those",
       "why": "*Those* — «те, вон те». А здесь «эти» → *These*."
      }
     ],
     "retry": {
      "q": "___ coins are very old. (Эти монеты…)",
      "opts": [
       {
        "t": "These",
        "ok": true,
        "why": "«Эти» и монет много → *These*."
       },
       {
        "t": "This",
        "why": "*This* — для одного предмета. Монет много → *These*."
       },
       {
        "t": "Those",
        "why": "*Those* — «те, вон те». А здесь «эти» → *These*."
       }
      ]
     }
    },
    {
     "q": "Look at ___ shell over there! (на ту ракушку)",
     "opts": [
      {
       "t": "that",
       "ok": true,
       "why": "«Та» и ракушка одна → *that*."
      },
      {
       "t": "those",
       "why": "*those* — для многих предметов. Ракушка одна → *that*."
      },
      {
       "t": "this",
       "why": "*this* — «эта, вот эта». А здесь «та, вон там» → *that*."
      }
     ],
     "retry": {
      "q": "Look at ___ bike over there! (на тот велосипед)",
      "opts": [
       {
        "t": "that",
        "ok": true,
        "why": "«Тот» и велосипед один → *that*."
       },
       {
        "t": "those",
        "why": "*those* — для многих предметов. Велосипед один → *that*."
       },
       {
        "t": "this",
        "why": "*this* — «этот, вот этот». А здесь «тот, вон там» → *that*."
       }
      ]
     }
    },
    {
     "q": "Those dolls ___ from Russia.",
     "opts": [
      {
       "t": "are",
       "ok": true,
       "why": "*Those* dolls — кукол много → *are*."
      },
      {
       "t": "is",
       "why": "*is* — для одного предмета. С those (много) → *are*."
      },
      {
       "t": "am",
       "why": "*am* — только с I. Кукол много → *are*."
      }
     ],
     "retry": {
      "q": "This toy car ___ very old.",
      "opts": [
       {
        "t": "is",
        "ok": true,
        "why": "*This* toy car — машинка одна → *is*."
       },
       {
        "t": "are",
        "why": "*are* — для многих. С this (один) → *is*."
       },
       {
        "t": "am",
        "why": "*am* — только с I. Машинка одна → *is*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини по-русски и по-английски",
   "hint": "этот → this, эти → these, тот → that, те → those. И не забудь: много — с окончанием -s.",
   "items": [
    {
     "pairs": [
      {
       "l": "эта марка",
       "r": "this stamp",
       "why": "«эта» и одна → *this* stamp."
      },
      {
       "l": "эти марки",
       "r": "these stamps",
       "why": "«эти» и много → *these* stamps."
      },
      {
       "l": "та машинка",
       "r": "that car",
       "why": "«та» и одна → *that* car."
      },
      {
       "l": "те машинки",
       "r": "those cars",
       "why": "«те» и много → *those* cars."
      },
      {
       "l": "эта ракушка",
       "r": "this shell",
       "why": "«эта» и одна → *this* shell."
      },
      {
       "l": "те ракушки",
       "r": "those shells",
       "why": "«те» и много → *those* shells."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "эта кукла",
        "r": "this doll",
        "why": "«эта» и одна → *this* doll."
       },
       {
        "l": "эти куклы",
        "r": "these dolls",
        "why": "«эти» и много → *these* dolls."
       },
       {
        "l": "та монета",
        "r": "that coin",
        "why": "«та» и одна → *that* coin."
       },
       {
        "l": "те монеты",
        "r": "those coins",
        "why": "«те» и много → *those* coins."
       },
       {
        "l": "этот комикс",
        "r": "this comic",
        "why": "«этот» и один → *this* comic."
       },
       {
        "l": "те комиксы",
        "r": "those comics",
        "why": "«те» и много → *those* comics."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "this / that или these / those?",
   "say": "Какое слово можно поставить перед этими словами?",
   "hint": "Посмотри на окончание: слово на -s / -es — это много → *these / those*. Без окончания — один → *this / that*.",
   "items": [
    {
     "cols": [
      "*this / that* …",
      "*these / those* …"
     ],
     "why": "Один предмет — this / that; много (слово на -s, -es) — these / those.",
     "cards": [
      {
       "t": "… stamp",
       "c": 0,
       "why": "*stamp* — одна марка → this / that stamp."
      },
      {
       "t": "… box",
       "c": 0,
       "why": "*box* — одна коробка → this / that box."
      },
      {
       "t": "… toy car",
       "c": 0,
       "why": "*toy car* — одна машинка → this / that toy car."
      },
      {
       "t": "… coins",
       "c": 1,
       "why": "*coins* — много монет → these / those coins."
      },
      {
       "t": "… boxes",
       "c": 1,
       "why": "*boxes* — много коробок → these / those boxes."
      },
      {
       "t": "… shells",
       "c": 1,
       "why": "*shells* — много ракушек → these / those shells."
      }
     ],
     "retry": {
      "cols": [
       "*this / that* …",
       "*these / those* …"
      ],
      "why": "Один предмет — this / that; много (слово на -s, -es) — these / those.",
      "cards": [
       {
        "t": "… doll",
        "c": 0,
        "why": "*doll* — одна кукла → this / that doll."
       },
       {
        "t": "… watch",
        "c": 0,
        "why": "*watch* — одни часы (один предмет) → this / that watch."
       },
       {
        "t": "… comic",
        "c": 0,
        "why": "*comic* — один комикс → this / that comic."
       },
       {
        "t": "… stamps",
        "c": 1,
        "why": "*stamps* — много марок → these / those stamps."
       },
       {
        "t": "… watches",
        "c": 1,
        "why": "*watches* — много часов → these / those watches."
       },
       {
        "t": "… toy soldiers",
        "c": 1,
        "why": "*toy soldiers* — много солдатиков → these / those toy soldiers."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Коллекция Энн",
   "say": "Прочитай, что где лежит, и выбери слово.",
   "hint": "Рядом, в руках — *this / these*. Подальше, «вон там» — *that / those*. Один — this / that, много — these / those.",
   "items": [
    {
     "names": [
      "Jack",
      "Ann"
     ],
     "scene": "Энн показывает Джеку коллекцию. Ракушки лежат на столе прямо перед ними, а коробка с монетами — на полке у окна.",
     "lines": [
      {
       "who": 0,
       "t": "Wow, Ann! What are ___?",
       "opts": [
        {
         "t": "these",
         "ok": true,
         "why": "Ракушки рядом, их много → *these*."
        },
        {
         "t": "this",
         "why": "*this* — для одного предмета, а ракушек много и стоит are → *these*."
        },
        {
         "t": "that",
         "why": "*that* — один и далеко. Ракушки рядом и их много → *these*."
        }
       ]
      },
      {
       "who": 1,
       "t": "___ are my shells. I've got forty!",
       "opts": [
        {
         "t": "These",
         "ok": true,
         "why": "Ракушки рядом и их много → *These*."
        },
        {
         "t": "This",
         "why": "С this — is. А здесь are и ракушек много → *These*."
        },
        {
         "t": "Those",
         "why": "*Those* — далеко. Ракушки прямо перед ними → *These*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! And what's in ___ box over there?",
       "opts": [
        {
         "t": "that",
         "ok": true,
         "why": "Коробка одна и далеко (over there) → *that*."
        },
        {
         "t": "those",
         "why": "*those* — для многих. Коробка одна → *that*."
        },
        {
         "t": "this",
         "why": "*this* — рядом. А коробка на полке, over there → *that*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh, ___ are my old coins.",
       "opts": [
        {
         "t": "those",
         "ok": true,
         "why": "Монеты в коробке на полке — далеко, их много → *those*."
        },
        {
         "t": "that",
         "why": "С that — is, и это один предмет. Монет много → *those*."
        },
        {
         "t": "these",
         "why": "*these* — рядом. А монеты далеко, на полке → *those*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Can I look at them?"
      },
      {
       "who": 1,
       "t": "Sure!"
      }
     ],
     "why": "Рядом: this (один) / these (много). Подальше: that (один) / those (много).",
     "retry": {
      "names": [
       "Kate",
       "Tom"
      ],
      "scene": "Том показывает Кейт свои игрушки. Машинки стоят на столе прямо перед ними, а комиксы лежат на шкафу в другом конце комнаты.",
      "lines": [
       {
        "who": 0,
        "t": "Tom, what are ___?",
        "opts": [
         {
          "t": "these",
          "ok": true,
          "why": "Машинки рядом, их много → *these*."
         },
         {
          "t": "this",
          "why": "*this* — для одного предмета, а машинок много и стоит are → *these*."
         },
         {
          "t": "that",
          "why": "*that* — один и далеко. Машинки рядом и их много → *these*."
         }
        ]
       },
       {
        "who": 1,
        "t": "___ are my toy cars. I've got thirty!",
        "opts": [
         {
          "t": "These",
          "ok": true,
          "why": "Машинки рядом и их много → *These*."
         },
         {
          "t": "This",
          "why": "С this — is. А здесь are и машинок много → *These*."
         },
         {
          "t": "Those",
          "why": "*Those* — далеко. Машинки прямо перед ними → *These*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! And what's on ___ cupboard over there?",
        "opts": [
         {
          "t": "that",
          "ok": true,
          "why": "Шкаф один и далеко (over there) → *that*."
         },
         {
          "t": "those",
          "why": "*those* — для многих. Шкаф один → *that*."
         },
         {
          "t": "this",
          "why": "*this* — рядом. А шкаф в другом конце комнаты → *that*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Oh, ___ are my comics.",
        "opts": [
         {
          "t": "those",
          "ok": true,
          "why": "Комиксы на шкафу — далеко, их много → *those*."
         },
         {
          "t": "that",
          "why": "С that — is, и это один предмет. Комиксов много → *those*."
         },
         {
          "t": "these",
          "why": "*these* — рядом. А комиксы далеко, на шкафу → *those*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Can I read them?"
       },
       {
        "who": 1,
        "t": "Sure!"
       }
      ],
      "why": "Рядом: this (один) / these (много). Подальше: that (один) / those (много)."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши this, that, these или those",
   "say": "Подсказка по-русски — в скобках.",
   "hint": "Один предмет → *this* (этот) или *that* (тот). Много → *these* (эти) или *those* (те). С this / that — is, с these / those — are.",
   "items": [
    {
     "q": "I like ___ comics. (эти)",
     "answers": [
      "these"
     ],
     "why": "«эти» → *these*: these comics.",
     "wrong": [
      {
       "a": [
        "this"
       ],
       "why": "*this* — «этот», для одного. «эти» → *these*."
      },
      {
       "a": [
        "those"
       ],
       "why": "*those* — «те». «эти» → *these*."
      },
      {
       "a": [
        "that"
       ],
       "why": "*that* — «тот», для одного. «эти» → *these*."
      }
     ],
     "other": "«эти» по-английски — *these*.",
     "retry": {
      "q": "I like ___ dolls. (эти)",
      "answers": [
       "these"
      ],
      "why": "«эти» → *these*: these dolls.",
      "wrong": [
       {
        "a": [
         "this"
        ],
        "why": "*this* — «эта», для одной. «эти» → *these*."
       },
       {
        "a": [
         "those"
        ],
        "why": "*those* — «те». «эти» → *these*."
       },
       {
        "a": [
         "that"
        ],
        "why": "*that* — «та», для одной. «эти» → *these*."
       }
      ],
      "other": "«эти» по-английски — *these*."
     }
    },
    {
     "q": "___ is my school over there. (Вон то…)",
     "answers": [
      "That"
     ],
     "why": "Один и далеко (over there) → *That*.",
     "wrong": [
      {
       "a": [
        "This"
       ],
       "why": "*This* — рядом. «Вон то», over there → *That*."
      },
      {
       "a": [
        "Those"
       ],
       "why": "*Those* — для многих, с are. Школа одна → *That*."
      }
     ],
     "other": "«то, вон то» — *That*.",
     "retry": {
      "q": "___ is my house over there. (Вон то…)",
      "answers": [
       "That"
      ],
      "why": "Один и далеко (over there) → *That*.",
      "wrong": [
       {
        "a": [
         "This"
        ],
        "why": "*This* — рядом. «Вон то», over there → *That*."
       },
       {
        "a": [
         "Those"
        ],
        "why": "*Those* — для многих, с are. Дом один → *That*."
       }
      ],
      "other": "«то, вон то» — *That*."
     }
    },
    {
     "q": "Are ___ your shoes over there? (те)",
     "answers": [
      "those"
     ],
     "why": "«те» и много → *those*.",
     "wrong": [
      {
       "a": [
        "that"
       ],
       "why": "*that* — для одного. Туфли — много (shoes) → *those*."
      },
      {
       "a": [
        "these"
       ],
       "why": "*these* — «эти», рядом. «те» → *those*."
      }
     ],
     "other": "«те» по-английски — *those*.",
     "retry": {
      "q": "Are ___ your books over there? (те)",
      "answers": [
       "those"
      ],
      "why": "«те» и много → *those*.",
      "wrong": [
       {
        "a": [
         "that"
        ],
        "why": "*that* — для одного. Книг много (books) → *those*."
       },
       {
        "a": [
         "these"
        ],
        "why": "*these* — «эти», рядом. «те» → *those*."
       }
      ],
      "other": "«те» по-английски — *those*."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "После *these / those* — много (слово на -s), после *this / that* — один.",
   "items": [
    {
     "q": "Три сочетания правильные, одно — с ошибкой. Найди его.",
     "cards": [
      {
       "t": "these dolls",
       "why": "*these* + много кукол — верно."
      },
      {
       "t": "those coins",
       "why": "*those* + много монет — верно."
      },
      {
       "t": "this stamps",
       "why": "Марок много (stamps) — нужно *these stamps*, а не this.",
       "ok": true
      },
      {
       "t": "that box",
       "why": "*that* + одна коробка — верно."
      }
     ],
     "why": "this / that — один предмет; these / those — много.",
     "retry": {
      "q": "Три сочетания правильные, одно — с ошибкой. Найди его.",
      "cards": [
       {
        "t": "those shells",
        "why": "*those* + много ракушек — верно."
       },
       {
        "t": "this car",
        "why": "*this* + одна машинка — верно."
       },
       {
        "t": "that toys",
        "why": "Игрушек много (toys) — нужно *those toys*, а не that.",
        "ok": true
       },
       {
        "t": "these stamps",
        "why": "*these* + много марок — верно."
       }
      ],
      "why": "this / that — один предмет; these / those — много."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Один → много",
   "say": "Перепиши предложение так, чтобы предметов было много.",
   "hint": "this → *these*, that → *those*, is → *are*; a / an убираем, к слову добавляем -s.",
   "items": [
    {
     "src": "This is a stamp.",
     "task": "Сделай множественное число",
     "answers": [
      "These are stamps."
     ],
     "why": "this → *these*, is → *are*, a stamp → *stamps*.",
     "wrong": [
      {
       "a": [
        "This are stamps."
       ],
       "why": "С много — не this, а *these*: These are stamps."
      },
      {
       "a": [
        "These is stamps."
       ],
       "why": "С these — *are*: These are stamps."
      },
      {
       "a": [
        "These are a stamps.",
        "These are stamp."
       ],
       "why": "Много марок — без a и с -s: *stamps*."
      },
      {
       "a": [
        "Those are stamps."
       ],
       "why": "this меняется на *these* (эти), а не на those (те)."
      }
     ],
     "other": "Нужно: These are stamps.",
     "retry": {
      "src": "This is a coin.",
      "task": "Сделай множественное число",
      "answers": [
       "These are coins."
      ],
      "why": "this → *these*, is → *are*, a coin → *coins*.",
      "wrong": [
       {
        "a": [
         "This are coins."
        ],
        "why": "С много — не this, а *these*: These are coins."
       },
       {
        "a": [
         "These is coins."
        ],
        "why": "С these — *are*: These are coins."
       },
       {
        "a": [
         "These are a coins.",
         "These are coin."
        ],
        "why": "Много монет — без a и с -s: *coins*."
       },
       {
        "a": [
         "Those are coins."
        ],
        "why": "this меняется на *these* (эти), а не на those (те)."
       }
      ],
      "other": "Нужно: These are coins."
     }
    },
    {
     "src": "That is a doll.",
     "task": "Сделай множественное число",
     "answers": [
      "Those are dolls."
     ],
     "why": "that → *those*, is → *are*, a doll → *dolls*.",
     "wrong": [
      {
       "a": [
        "That are dolls."
       ],
       "why": "С много — не that, а *those*: Those are dolls."
      },
      {
       "a": [
        "Those is dolls."
       ],
       "why": "С those — *are*: Those are dolls."
      },
      {
       "a": [
        "Those are a dolls.",
        "Those are doll."
       ],
       "why": "Много кукол — без a и с -s: *dolls*."
      },
      {
       "a": [
        "These are dolls."
       ],
       "why": "that меняется на *those* (те), а не на these (эти)."
      }
     ],
     "other": "Нужно: Those are dolls.",
     "retry": {
      "src": "That is a shell.",
      "task": "Сделай множественное число",
      "answers": [
       "Those are shells."
      ],
      "why": "that → *those*, is → *are*, a shell → *shells*.",
      "wrong": [
       {
        "a": [
         "That are shells."
        ],
        "why": "С много — не that, а *those*: Those are shells."
       },
       {
        "a": [
         "Those is shells."
        ],
        "why": "С those — *are*: Those are shells."
       },
       {
        "a": [
         "Those are a shells.",
         "Those are shell."
        ],
        "why": "Много ракушек — без a и с -s: *shells*."
       },
       {
        "a": [
         "These are shells."
        ],
        "why": "that меняется на *those* (те), а не на these (эти)."
       }
      ],
      "other": "Нужно: Those are shells."
     }
    },
    {
     "src": "This toy car is old.",
     "task": "Сделай множественное число",
     "answers": [
      "These toy cars are old."
     ],
     "why": "this → *these*, car → *cars*, is → *are*.",
     "wrong": [
      {
       "a": [
        "These toy car are old.",
        "These toy car is old."
       ],
       "why": "После these — много: *toy cars*."
      },
      {
       "a": [
        "These toy cars is old."
       ],
       "why": "Машинок много — *are*: These toy cars are old."
      },
      {
       "a": [
        "This toy cars are old."
       ],
       "why": "С много — *these*: These toy cars are old."
      }
     ],
     "other": "Нужно: These toy cars are old.",
     "retry": {
      "src": "That comic is funny.",
      "task": "Сделай множественное число",
      "answers": [
       "Those comics are funny."
      ],
      "why": "that → *those*, comic → *comics*, is → *are*.",
      "wrong": [
       {
        "a": [
         "Those comic are funny.",
         "Those comic is funny."
        ],
        "why": "После those — много: *comics*."
       },
       {
        "a": [
         "Those comics is funny."
        ],
        "why": "Комиксов много — *are*: Those comics are funny."
       },
       {
        "a": [
         "That comics are funny."
        ],
        "why": "С много — *those*: Those comics are funny."
       }
      ],
      "other": "Нужно: Those comics are funny."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Смотри на глагол и на слово после this / that / these / those: is и один предмет или are и много?",
   "items": [
    {
     "task": "В тексте две ошибки в словах this / that / these / those. Нажми на них.",
     "text": "These dolls are from Russia. This stamps are very old. That box is big. Those coin is from Spain.",
     "ok": [
      5,
      14
     ],
     "notes": {
      "5": "*stamps are* — марок много, значит *These* stamps.",
      "14": "*coin is* — монета одна, значит *That* coin.",
      "0": "*These dolls are* — много кукол, верно.",
      "10": "*That box is* — одна коробка, верно.",
      "6": "*stamps are* — верно. Ошибка в слове перед ними.",
      "15": "*coin is* — верно. Ошибка в слове перед ним."
     },
     "why": "This stamps → These stamps; Those coin → That coin.",
     "retry": {
      "task": "В тексте две ошибки в словах this / that / these / those. Нажми на них.",
      "text": "This shell is from the Black Sea. That comics are funny. Those toy soldiers are old. These watch is new.",
      "ok": [
       7,
       16
      ],
      "notes": {
       "7": "*comics are* — комиксов много, значит *Those* comics.",
       "16": "*watch is* — часы одни, значит *This* watch.",
       "0": "*This shell is* — одна ракушка, верно.",
       "11": "*Those toy soldiers are* — много солдатиков, верно.",
       "8": "*comics are* — верно. Ошибка в слове перед ними.",
       "17": "*watch is* — верно. Ошибка в слове перед ним."
      },
      "why": "That comics → Those comics; These watch → This watch."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Начни с this / that / these / those, потом is или are.",
   "items": [
    {
     "ru": "Вон те ракушки — из Англии.",
     "words": [
      "those",
      "shells",
      "are",
      "from",
      "England"
     ],
     "extra": [
      "that"
     ],
     "answer": "Those shells are from England.",
     "why": "«вон те» и много → *Those* shells are…",
     "wrong": [
      {
       "a": "those are shells from England",
       "why": "Так получится «Вон то — ракушки из Англии». Нужно: *Those shells are from England.*"
      },
      {
       "a": "shells those are from England",
       "why": "*those* стоит перед словом shells: *Those shells …*"
      }
     ],
     "extraWhy": {
      "that": "*that* — для одного. Ракушек много → *those*."
     },
     "retry": {
      "ru": "Вон те монеты — из Испании.",
      "words": [
       "those",
       "coins",
       "are",
       "from",
       "Spain"
      ],
      "extra": [
       "that"
      ],
      "answer": "Those coins are from Spain.",
      "why": "«вон те» и много → *Those* coins are…",
      "wrong": [
       {
        "a": "those are coins from Spain",
        "why": "Так получится «Вон то — монеты из Испании». Нужно: *Those coins are from Spain.*"
       },
       {
        "a": "coins those are from Spain",
        "why": "*those* стоит перед словом coins: *Those coins …*"
       }
      ],
      "extraWhy": {
       "that": "*that* — для одного. Монет много → *those*."
      }
     }
    },
    {
     "ru": "Эта кукла очень старая.",
     "words": [
      "this",
      "doll",
      "is",
      "very",
      "old"
     ],
     "extra": [
      "these"
     ],
     "answer": "This doll is very old.",
     "why": "«эта» и одна → *This* doll is…",
     "wrong": [
      {
       "a": "doll this is very old",
       "why": "*this* стоит перед словом doll: *This doll …*"
      },
      {
       "a": "is this doll very old",
       "why": "Это вопрос. А нужно утверждение: *This doll is very old.*"
      }
     ],
     "extraWhy": {
      "these": "*these* — для многих. Кукла одна → *this*."
     },
     "retry": {
      "ru": "Эта марка очень красивая.",
      "words": [
       "this",
       "stamp",
       "is",
       "very",
       "beautiful"
      ],
      "extra": [
       "these"
      ],
      "answer": "This stamp is very beautiful.",
      "why": "«эта» и одна → *This* stamp is…",
      "wrong": [
       {
        "a": "stamp this is very beautiful",
        "why": "*this* стоит перед словом stamp: *This stamp …*"
       },
       {
        "a": "is this stamp very beautiful",
        "why": "Это вопрос. А нужно утверждение: *This stamp is very beautiful.*"
       }
      ],
      "extraWhy": {
       "these": "*these* — для многих. Марка одна → *this*."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или с ошибкой?",
   "hint": "Проверь три вещи: слово this / that / these / those, is или are, одно или много.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "These are my toy soldiers.",
       "ok": true,
       "why": "Здесь всё верно: these + are + много солдатиков.",
       "brief": "these + are + soldiers."
      },
      {
       "s": "This are my comics.",
       "ok": false,
       "why": "Комиксов много: *These are* my comics.",
       "brief": "много → these are."
      },
      {
       "s": "That is a nice doll.",
       "ok": true,
       "why": "Здесь всё верно: that + is + одна кукла.",
       "brief": "that + is + a doll."
      },
      {
       "s": "Those box is big.",
       "ok": false,
       "why": "Коробка одна: *That box* is big.",
       "brief": "одна → that."
      },
      {
       "s": "Those coins are from England.",
       "ok": true,
       "why": "Здесь всё верно: those + много монет + are.",
       "brief": "those + coins + are."
      }
     ],
     "why": "this / that + один + is; these / those + много + are.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "These shells are beautiful.",
        "ok": true,
        "why": "Здесь всё верно: these + много ракушек + are.",
        "brief": "these + shells + are."
       },
       {
        "s": "That are my stamps.",
        "ok": false,
        "why": "Марок много: *Those are* my stamps.",
        "brief": "много → those are."
       },
       {
        "s": "This is my old watch.",
        "ok": true,
        "why": "Здесь всё верно: this + is + одни часы.",
        "brief": "this + is + watch."
       },
       {
        "s": "These doll is from Spain.",
        "ok": false,
        "why": "Кукла одна: *This doll* is from Spain.",
        "brief": "одна → this."
       },
       {
        "s": "Those are my friends.",
        "ok": true,
        "why": "Здесь всё верно: those + are + много друзей.",
        "brief": "those + are + friends."
       }
      ],
      "why": "this / that + один + is; these / those + много + are."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильное.",
   "hint": "Слово на -s — много → *these / those*. Одно — *this / that*.",
   "items": [
    {
     "s": "This shells are from the Black Sea.",
     "bad": 0,
     "fix": [
      "These"
     ],
     "why": "Ракушек много → *These* shells.",
     "wrong": [
      {
       "a": [
        "Those"
       ],
       "why": "«Эти» ракушки рядом — *These*; those — «те, вон те»."
      },
      {
       "a": [
        "That"
       ],
       "why": "*That* — для одного. Ракушек много → *These*."
      }
     ],
     "pick": {
      "1": "*shells* — верно: ракушек много (are). Ошибка — в слове перед ним.",
      "2": "*are* — верно: ракушек много."
     },
     "retry": {
      "s": "This coins are from Spain.",
      "bad": 0,
      "fix": [
       "These"
      ],
      "why": "Монет много → *These* coins.",
      "wrong": [
       {
        "a": [
         "Those"
        ],
        "why": "«Эти» монеты рядом — *These*; those — «те, вон те»."
       },
       {
        "a": [
         "That"
        ],
        "why": "*That* — для одного. Монет много → *These*."
       }
      ],
      "pick": {
       "1": "*coins* — верно: монет много (are). Ошибка — в слове перед ним.",
       "2": "*are* — верно: монет много."
      }
     }
    },
    {
     "s": "Look at that dolls over there!",
     "bad": 2,
     "fix": [
      "those"
     ],
     "why": "Кукол много и они далеко → *those* dolls.",
     "wrong": [
      {
       "a": [
        "these"
       ],
       "why": "*these* — рядом. А куклы over there → *those*."
      },
      {
       "a": [
        "this"
       ],
       "why": "*this* — для одного и рядом. Кукол много и они далеко → *those*."
      }
     ],
     "pick": {
      "3": "*dolls* — верно: кукол много. Ошибка — в слове перед ним.",
      "4": "*over there* — верно: «вон там»."
     },
     "retry": {
      "s": "Look at that birds over there!",
      "bad": 2,
      "fix": [
       "those"
      ],
      "why": "Птиц много и они далеко → *those* birds.",
      "wrong": [
       {
        "a": [
         "these"
        ],
        "why": "*these* — рядом. А птицы over there → *those*."
       },
       {
        "a": [
         "this"
        ],
        "why": "*this* — для одного и рядом. Птиц много и они далеко → *those*."
       }
      ],
      "pick": {
       "3": "*birds* — верно: птиц много. Ошибка — в слове перед ним.",
       "4": "*over there* — верно: «вон там»."
      }
     }
    }
   ]
  }
 ]
};
