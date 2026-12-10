/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-some-any-more",
 "grade": 5,
 "group": "10+",
 "module": "Module 8 · Special days",
 "topic": "a/an/some/any",
 "title": "a/an или some/any? Просьбы и предложения с some",
 "memo": {
  "rule": "Одна штука — всегда *a / an*, в любом предложении. *some / any* — только перед мн. ч. и неисчисляемыми. Просим или предлагаем — *some* даже в вопросе.",
  "table": {
   "head": [
    "",
    "Одна штука",
    "Мн. ч. и неисчисляемые"
   ],
   "rows": [
    [
     "{g:+}",
     "There is {b:an} apple.\nЕсть яблоко.",
     "There are {g:some} apples.\nЕсть несколько яблок."
    ],
    [
     "{r:−}",
     "There isn't {b:an} apple.\nЯблока нет.",
     "There isn't {r:any} jam.\nДжема нет."
    ],
    [
     "{p:?}",
     "Is there {b:an} apple?\nЯблоко есть?",
     "Are there {p:any} apples?\nЯблоки есть?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Просьба и предложение — some",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "Просим",
      "Can I have {g:some} water, please?\nМожно мне воды, пожалуйста?"
     ],
     [
      "Предлагаем",
      "Would you like {g:some} biscuits?\nХочешь печенья?"
     ],
     [
      "Есть ли?",
      "Are there {p:any} biscuits?\nПеченье есть?"
     ]
    ]
   },
   {
    "title": "Как перевести some",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "Мн. ч.",
      "There are {g:some} eggs.\nЕсть *несколько* яиц."
     ],
     [
      "Неисчисляемое",
      "There is {g:some} milk.\nЕсть молоко.\n(не переводим или «немного»)"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "There is some apple.",
    "good": "There is an apple.",
    "why": "Одна штука — *a / an*."
   },
   {
    "bad": "Is there any banana?",
    "good": "Is there a banana?",
    "why": "Одна штука — *a*, и в вопросе тоже."
   },
   {
    "bad": "Can I have any juice, please?",
    "good": "Can I have some juice, please?",
    "why": "Это просьба — *some*."
   }
  ],
  "remember": "Одна штука — {b:a / an} всегда. Просим (Can I have…?) или предлагаем (Would you like…?) — {g:some}.",
  "note": "*Would you like…?* — вежливое «Хочешь…? / Не хотите ли…?».",
  "examples": [
   {
    "en": "There isn't an orange in the fridge.",
    "ru": "В холодильнике нет апельсина."
   },
   {
    "en": "Would you like some tea?",
    "ru": "Хотите чаю?"
   },
   {
    "en": "Can I have some cake, please?",
    "ru": "Можно мне торта, пожалуйста?"
   },
   {
    "en": "There are some eggs in the box.",
    "ru": "В коробке несколько яиц."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "a / an или some / any?",
   "say": "Разложи предложения: какое слово встанет на место пропуска.",
   "hint": "Сначала посмотри на слово: одна штука (banana, egg) — *a / an*. Мн. ч. (bananas) или неисчисляемое (milk) — *some / any*.",
   "items": [
    {
     "cols": [
      "*a / an*",
      "*some / any*"
     ],
     "why": "Одна штука (исчисляемое ед. ч.) — *a / an* в любом предложении. Мн. ч. и неисчисляемые — *some / any*.",
     "cards": [
      {
       "t": "There is … banana in the bag.",
       "c": 0,
       "why": "Банан один — *a banana*."
      },
      {
       "t": "Is there … egg in the fridge?",
       "c": 0,
       "why": "Яйцо одно — *an egg*, и в вопросе тоже."
      },
      {
       "t": "There isn't … sandwich for me.",
       "c": 0,
       "why": "Бутерброд один — *a sandwich*, и в отрицании тоже."
      },
      {
       "t": "There are … bananas in the bag.",
       "c": 1,
       "why": "Мн. ч., утверждение — *some bananas*."
      },
      {
       "t": "Is there … milk?",
       "c": 1,
       "why": "*milk* — неисчисляемое, вопрос — *any milk*."
      },
      {
       "t": "Can I have … water, please?",
       "c": 1,
       "why": "Просьба, неисчисляемое — *some water*."
      },
      {
       "t": "We haven't got … crisps.",
       "c": 1,
       "why": "Мн. ч., отрицание — *any crisps*."
      }
     ],
     "retry": {
      "cols": [
       "*a / an*",
       "*some / any*"
      ],
      "why": "Одна штука (исчисляемое ед. ч.) — *a / an* в любом предложении. Мн. ч. и неисчисляемые — *some / any*.",
      "cards": [
       {
        "t": "There's … onion in the soup.",
        "c": 0,
        "why": "Луковица одна — *an onion*."
       },
       {
        "t": "Have you got … pencil?",
        "c": 0,
        "why": "Карандаш один — *a pencil*, и в вопросе тоже."
       },
       {
        "t": "There isn't … orange in my bag.",
        "c": 0,
        "why": "Апельсин один — *an orange*, и в отрицании тоже."
       },
       {
        "t": "There are … tomatoes in the salad.",
        "c": 1,
        "why": "Мн. ч., утверждение — *some tomatoes*."
       },
       {
        "t": "Is there … flour?",
        "c": 1,
        "why": "*flour* — неисчисляемое, вопрос — *any flour*."
       },
       {
        "t": "Would you like … lemonade?",
        "c": 1,
        "why": "Предложение, неисчисляемое — *some lemonade*."
       },
       {
        "t": "There aren't … candles.",
        "c": 1,
        "why": "Мн. ч., отрицание — *any candles*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери слово",
   "hint": "Одна штука — *a / an* в любом предложении. Просьба (Can I have…?) — *some*.",
   "items": [
    {
     "q": "Is there ___ apple in your bag?",
     "opts": [
      {
       "t": "an",
       "ok": true,
       "why": "Яблоко одно — *an apple* (перед гласной an). В вопросе тоже *an*."
      },
      {
       "t": "any",
       "why": "*any* — только с мн. ч. и неисчисляемыми. Apple — одна штука, поэтому *an*, и в вопросе тоже."
      },
      {
       "t": "some",
       "why": "*some* — только с мн. ч. и неисчисляемыми. Apple — одна штука, поэтому *an*."
      }
     ],
     "retry": {
      "q": "Is there ___ banana for me?",
      "opts": [
       {
        "t": "a",
        "ok": true,
        "why": "Банан один — *a banana*. В вопросе тоже *a*."
       },
       {
        "t": "any",
        "why": "*any* — только с мн. ч. и неисчисляемыми. Banana — одна штука, поэтому *a*, и в вопросе тоже."
       },
       {
        "t": "some",
        "why": "*some* — только с мн. ч. и неисчисляемыми. Banana — одна штука, поэтому *a*."
       }
      ]
     }
    },
    {
     "q": "Can I have ___ water, please?",
     "opts": [
      {
       "t": "some",
       "ok": true,
       "why": "*Can I have…?* — это просьба, а в просьбе *some*."
      },
      {
       "t": "any",
       "why": "Это не вопрос «есть ли?», а просьба. В просьбе — *some*."
      },
      {
       "t": "a",
       "why": "*water* — неисчисляемое, *a* перед ним не ставим."
      }
     ],
     "retry": {
      "q": "Can I have ___ milk, please?",
      "opts": [
       {
        "t": "some",
        "ok": true,
        "why": "*Can I have…?* — это просьба, а в просьбе *some*."
       },
       {
        "t": "any",
        "why": "Это не вопрос «есть ли?», а просьба. В просьбе — *some*."
       },
       {
        "t": "a",
        "why": "*milk* — неисчисляемое, *a* перед ним не ставим."
       }
      ]
     }
    },
    {
     "q": "There isn't ___ orange in the fridge.",
     "opts": [
      {
       "t": "an",
       "ok": true,
       "why": "Апельсин один — *an orange*. В отрицании тоже *an*."
      },
      {
       "t": "any",
       "why": "*any* — только с мн. ч. и неисчисляемыми. Orange — одна штука, поэтому *an*, и в отрицании тоже."
      },
      {
       "t": "some",
       "why": "*some* — только с мн. ч. и неисчисляемыми. Orange — одна штука, поэтому *an*."
      }
     ],
     "retry": {
      "q": "We haven't got ___ egg for the cake.",
      "opts": [
       {
        "t": "an",
        "ok": true,
        "why": "Яйцо одно — *an egg*. В отрицании тоже *an*."
       },
       {
        "t": "any",
        "why": "*any* — только с мн. ч. и неисчисляемыми. Egg — одна штука, поэтому *an*, и в отрицании тоже."
       },
       {
        "t": "some",
        "why": "*some* — только с мн. ч. и неисчисляемыми. Egg — одна штука, поэтому *an*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Найди перевод",
   "hint": "*some* перед мн. ч. — «несколько», перед неисчисляемым — не переводим. *Would you like…?* — «Хочешь…?», *Can I have…?* — «Можно мне…?».",
   "items": [
    {
     "pairs": [
      {
       "l": "There are some apples in the basket.",
       "r": "В корзине несколько яблок.",
       "why": "*some* перед мн. ч. — «несколько»."
      },
      {
       "l": "There is an apple in the basket.",
       "r": "В корзине есть яблоко.",
       "why": "*an apple* — одно яблоко."
      },
      {
       "l": "There is some milk in the jug.",
       "r": "В кувшине есть молоко.",
       "why": "*some* перед неисчисляемым (milk) не переводим."
      },
      {
       "l": "Can I have some water, please?",
       "r": "Можно мне воды, пожалуйста?",
       "why": "Просьба: *some* перед неисчисляемым не переводим."
      },
      {
       "l": "Would you like some biscuits?",
       "r": "Хочешь печенья?",
       "why": "*Would you like…?* — предложение: «Хочешь…?»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "There are some oranges on the table.",
        "r": "На столе несколько апельсинов.",
        "why": "*some* перед мн. ч. — «несколько»."
       },
       {
        "l": "There is an orange on the table.",
        "r": "На столе есть апельсин.",
        "why": "*an orange* — один апельсин."
       },
       {
        "l": "There is some juice in the glass.",
        "r": "В стакане есть сок.",
        "why": "*some* перед неисчисляемым (juice) не переводим."
       },
       {
        "l": "Can I have some sugar, please?",
        "r": "Можно мне сахара, пожалуйста?",
        "why": "Просьба: *some* перед неисчисляемым не переводим."
       },
       {
        "l": "Would you like some tea?",
        "r": "Хочешь чаю?",
        "why": "*Would you like…?* — предложение: «Хочешь…?»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В гостях у бабушки",
   "say": "Выбери подходящее слово в каждой реплике.",
   "hint": "Одна штука — *a / an*. Просим (Can I have…?) и предлагаем (Would you like…?) — *some*. Отрицание — *any*.",
   "items": [
    {
     "names": [
      "Grandma",
      "Ben"
     ],
     "scene": "Бен пришёл в гости к бабушке.",
     "lines": [
      {
       "who": 0,
       "t": "Hello, Ben! Would you like ___ biscuits?",
       "opts": [
        {
         "t": "some",
         "ok": true,
         "why": "*Would you like…?* — предложение, в нём *some*."
        },
        {
         "t": "a",
         "why": "*biscuits* — мн. ч., *a* перед ним не ставим."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, please! Can I have ___ milk too?",
       "opts": [
        {
         "t": "some",
         "ok": true,
         "why": "*Can I have…?* — просьба, в ней *some*."
        },
        {
         "t": "any",
         "why": "Бен не спрашивает, есть ли молоко, — он просит. В просьбе *some*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Of course. Would you like ___ sandwich?",
       "opts": [
        {
         "t": "a",
         "ok": true,
         "why": "Бутерброд один — *a sandwich*."
        },
        {
         "t": "some",
         "why": "*some* — с мн. ч. и неисчисляемыми. Sandwich — одна штука: *a sandwich*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, please! Is there ___ egg sandwich?",
       "opts": [
        {
         "t": "an",
         "ok": true,
         "why": "Бутерброд один, а *egg* начинается с гласной — *an egg sandwich*."
        },
        {
         "t": "any",
         "why": "*any* — с мн. ч. и неисчисляемыми. Бутерброд один: *an egg sandwich*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Sorry, there aren't ___ egg sandwiches. But there's a cheese sandwich!",
       "opts": [
        {
         "t": "any",
         "ok": true,
         "why": "*aren't* — отрицание, мн. ч. — *any sandwiches*."
        },
        {
         "t": "some",
         "why": "Это отрицание (aren't), а не просьба: *any*."
        }
       ]
      }
     ],
     "why": "Одна штука — *a / an*. Просьба и предложение — *some*. Отрицание — *any*.",
     "retry": {
      "names": [
       "Lucy",
       "Mum"
      ],
      "scene": "Люси пришла из школы голодная.",
      "lines": [
       {
        "who": 0,
        "t": "Mum, I'm hungry! Is there ___ banana?",
        "opts": [
         {
          "t": "a",
          "ok": true,
          "why": "Банан один — *a banana*, и в вопросе тоже."
         },
         {
          "t": "any",
          "why": "*any* — с мн. ч. и неисчисляемыми. Banana — одна штука: *a banana*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Sorry, there isn't. Would you like ___ sandwich?",
        "opts": [
         {
          "t": "a",
          "ok": true,
          "why": "Бутерброд один — *a sandwich*."
         },
         {
          "t": "some",
          "why": "*some* — с мн. ч. и неисчисляемыми. Sandwich — одна штука: *a sandwich*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, please. Can I have ___ juice too?",
        "opts": [
         {
          "t": "some",
          "ok": true,
          "why": "*Can I have…?* — просьба, в ней *some*."
         },
         {
          "t": "any",
          "why": "Люси не спрашивает, есть ли сок, — она просит. В просьбе *some*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Here you are. Would you like ___ biscuits?",
        "opts": [
         {
          "t": "some",
          "ok": true,
          "why": "*Would you like…?* — предложение, в нём *some*."
         },
         {
          "t": "a",
          "why": "*biscuits* — мн. ч., *a* перед ним не ставим."
         }
        ]
       },
       {
        "who": 0,
        "t": "No, thank you, Mum!"
       }
      ],
      "why": "Одна штука — *a / an*. Просьба и предложение — *some*."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши a, an, some или any",
   "hint": "Одна штука — *a / an* (в любом предложении). Мн. ч. и неисчисляемое: утверждение и просьба — *some*, отрицание и вопрос «есть ли?» — *any*.",
   "items": [
    {
     "q": "There isn't ___ egg in the fridge.",
     "answers": [
      "an"
     ],
     "why": "Яйцо одно — *an egg* (перед гласной an). В отрицании тоже *an*.",
     "wrong": [
      {
       "a": [
        "any"
       ],
       "why": "*any* — с мн. ч. и неисчисляемыми. Egg — одна штука: *an egg*."
      },
      {
       "a": [
        "a"
       ],
       "why": "Перед гласным звуком — *an*: an egg."
      }
     ],
     "other": "Впиши a, an, some или any. Одна штука — a / an; просьба — some.",
     "retry": {
      "q": "There isn't ___ onion in the salad.",
      "answers": [
       "an"
      ],
      "why": "Луковица одна — *an onion* (перед гласной an). В отрицании тоже *an*.",
      "wrong": [
       {
        "a": [
         "any"
        ],
        "why": "*any* — с мн. ч. и неисчисляемыми. Onion — одна штука: *an onion*."
       },
       {
        "a": [
         "a"
        ],
        "why": "Перед гласным звуком — *an*: an onion."
       }
      ],
      "other": "Впиши a, an, some или any. Одна штука — a / an; просьба — some."
     }
    },
    {
     "q": "Can I have ___ orange juice, please?",
     "answers": [
      "some"
     ],
     "why": "Просьба — *some*: Can I have some orange juice?",
     "wrong": [
      {
       "a": [
        "any"
       ],
       "why": "Это просьба, а не вопрос «есть ли?». В просьбе — *some*."
      },
      {
       "a": [
        "an",
        "a"
       ],
       "why": "*juice* — неисчисляемое, *a / an* не ставим. Просьба — *some*."
      }
     ],
     "other": "Впиши a, an, some или any. Одна штука — a / an; просьба — some.",
     "retry": {
      "q": "Can I have ___ bread, please?",
      "answers": [
       "some"
      ],
      "why": "Просьба — *some*: Can I have some bread?",
      "wrong": [
       {
        "a": [
         "any"
        ],
        "why": "Это просьба, а не вопрос «есть ли?». В просьбе — *some*."
       },
       {
        "a": [
         "a"
        ],
        "why": "*bread* — неисчисляемое, *a* не ставим. Просьба — *some*."
       }
      ],
      "other": "Впиши a, an, some или any. Одна штука — a / an; просьба — some."
     }
    },
    {
     "q": "Is there ___ pear in the bowl?",
     "answers": [
      "a"
     ],
     "why": "Груша одна — *a pear*. В вопросе тоже *a*.",
     "wrong": [
      {
       "a": [
        "any"
       ],
       "why": "*any* — с мн. ч. и неисчисляемыми. Pear — одна штука: *a pear*."
      },
      {
       "a": [
        "an"
       ],
       "why": "*pear* начинается с согласного звука — *a pear*."
      }
     ],
     "other": "Впиши a, an, some или any. Одна штука — a / an; просьба — some.",
     "retry": {
      "q": "Have you got ___ pencil?",
      "answers": [
       "a"
      ],
      "why": "Карандаш один — *a pencil*. В вопросе тоже *a*.",
      "wrong": [
       {
        "a": [
         "any"
        ],
        "why": "*any* — с мн. ч. и неисчисляемыми. Pencil — одна штука: *a pencil*."
       },
       {
        "a": [
         "an"
        ],
        "why": "*pencil* начинается с согласного звука — *a pencil*."
       }
      ],
      "other": "Впиши a, an, some или any. Одна штука — a / an; просьба — some."
     }
    },
    {
     "q": "There are ___ sweets in the box.",
     "answers": [
      "some"
     ],
     "why": "Мн. ч., утверждение — *some sweets*.",
     "wrong": [
      {
       "a": [
        "any"
       ],
       "why": "Это утверждение — *some*."
      },
      {
       "a": [
        "a"
       ],
       "why": "*sweets* — мн. ч., *a* не ставим."
      }
     ],
     "other": "Впиши a, an, some или any. Одна штука — a / an; просьба — some.",
     "retry": {
      "q": "There are ___ balloons on the door.",
      "answers": [
       "some"
      ],
      "why": "Мн. ч., утверждение — *some balloons*.",
      "wrong": [
       {
        "a": [
         "any"
        ],
        "why": "Это утверждение — *some*."
       },
       {
        "a": [
         "a"
        ],
        "why": "*balloons* — мн. ч., *a* не ставим."
       }
      ],
      "other": "Впиши a, an, some или any. Одна штука — a / an; просьба — some."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Как перевести some?",
   "hint": "Перед мн. ч. (apples) *some* = «несколько». Перед неисчисляемым (juice, milk) *some* на русский не переводим.",
   "items": [
    {
     "task": "Нажми на каждое some, которое переводится словом «несколько».",
     "text": "There are some apples on the table. Can I have some juice, please? Mum has bought some cheese and some eggs.",
     "ok": [
      2,
      19
     ],
     "notes": {
      "10": "*some juice* — перед неисчисляемым some не переводим: «Можно мне сока?»",
      "16": "*some cheese* — перед неисчисляемым some не переводим: «Мама купила сыр»."
     },
     "why": "«Несколько» — перед мн. ч.: *some apples*, *some eggs*. Перед неисчисляемыми (juice, cheese) some не переводим.",
     "retry": {
      "task": "Нажми на каждое some, которое переводится словом «несколько».",
      "text": "Would you like some tea? There are some biscuits in the tin. Dad has made some soup and some sandwiches.",
      "ok": [
       7,
       18
      ],
      "notes": {
       "3": "*some tea* — перед неисчисляемым some не переводим: «Хочешь чаю?»",
       "15": "*some soup* — перед неисчисляемым some не переводим: «Папа сварил суп»."
      },
      "why": "«Несколько» — перед мн. ч.: *some biscuits*, *some sandwiches*. Перед неисчисляемыми (tea, soup) some не переводим."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Одна штука (apple, egg, banana) — *a / an* даже в отрицании и вопросе. Просьба и предложение — *some*.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "There is an orange in my bag.",
       "ok": true,
       "why": "Всё верно: апельсин один — *an orange*.",
       "brief": "Одна штука — an."
      },
      {
       "s": "Is there any apple on the table?",
       "ok": false,
       "why": "Яблоко одно — *an*, и в вопросе тоже: Is there an apple on the table?",
       "brief": "Одна штука — an."
      },
      {
       "s": "Can I have some water, please?",
       "ok": true,
       "why": "Всё верно: просьба — *some*.",
       "brief": "Просьба — some."
      },
      {
       "s": "There isn't some egg in the fridge.",
       "ok": false,
       "why": "Яйцо одно — *an egg*: There isn't an egg in the fridge.",
       "brief": "Одна штука — an."
      },
      {
       "s": "Would you like some cake?",
       "ok": true,
       "why": "Всё верно: предлагаем — *some*.",
       "brief": "Предложение — some."
      }
     ],
     "why": "Одна штука — *a / an* в любом предложении. Просьба и предложение — *some*.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Is there a pencil on the desk?",
        "ok": true,
        "why": "Всё верно: карандаш один — *a pencil*, и в вопросе тоже.",
        "brief": "Одна штука — a."
       },
       {
        "s": "There is some banana for you.",
        "ok": false,
        "why": "Банан один — *a banana*: There is a banana for you.",
        "brief": "Одна штука — a."
       },
       {
        "s": "Can I have some milk, please?",
        "ok": true,
        "why": "Всё верно: просьба — *some*.",
        "brief": "Просьба — some."
       },
       {
        "s": "There aren't any oranges.",
        "ok": true,
        "why": "Всё верно: мн. ч., отрицание — *any*.",
        "brief": "Отрицание — any."
       },
       {
        "s": "We haven't got any onion.",
        "ok": false,
        "why": "Луковица одна — *an onion*: We haven't got an onion.",
        "brief": "Одна штука — an."
       }
      ],
      "why": "Одна штука — *a / an* в любом предложении. Просьба — *some*. Мн. ч. в отрицании — *any*."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Просьба — *Can I have some…, please?* Предложение — *Would you like…?* Одна штука — *a / an*.",
   "items": [
    {
     "ru": "Можно мне чаю, пожалуйста?",
     "words": [
      "can",
      "I",
      "have",
      "some",
      "tea,",
      "please"
     ],
     "extra": [
      "any"
     ],
     "answer": "Can I have some tea, please?",
     "why": "Просьба: *Can I have some …, please?*",
     "extraWhy": {
      "any": "Это просьба — в ней *some*, а не any."
     },
     "other": "Начни с Can I have.",
     "retry": {
      "ru": "Можно мне молока, пожалуйста?",
      "words": [
       "can",
       "I",
       "have",
       "some",
       "milk,",
       "please"
      ],
      "extra": [
       "any"
      ],
      "answer": "Can I have some milk, please?",
      "why": "Просьба: *Can I have some …, please?*",
      "extraWhy": {
       "any": "Это просьба — в ней *some*, а не any."
      },
      "other": "Начни с Can I have."
     }
    },
    {
     "ru": "Хочешь бутерброд?",
     "words": [
      "would",
      "you",
      "like",
      "a",
      "sandwich"
     ],
     "extra": [
      "some"
     ],
     "answer": "Would you like a sandwich?",
     "why": "Предложение: *Would you like …?* Бутерброд один — *a sandwich*.",
     "extraWhy": {
      "some": "Бутерброд один — *a sandwich*. *some* — с мн. ч. и неисчисляемыми."
     },
     "other": "Начни с Would you like.",
     "retry": {
      "ru": "Хочешь яблоко?",
      "words": [
       "would",
       "you",
       "like",
       "an",
       "apple"
      ],
      "extra": [
       "some"
      ],
      "answer": "Would you like an apple?",
      "why": "Предложение: *Would you like …?* Яблоко одно — *an apple*.",
      "extraWhy": {
       "some": "Яблоко одно — *an apple*. *some* — с мн. ч. и неисчисляемыми."
      },
      "other": "Начни с Would you like."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Посмотри на слово после пропуска: одна штука — *a / an*, мн. ч. или неисчисляемое — *some / any*.",
   "items": [
    {
     "q": "Где нужно a или an, а не some или any?",
     "cards": [
      {
       "t": "Is there … orange?",
       "ok": true,
       "why": "Апельсин один — *an orange*. В остальных — мн. ч. или неисчисляемое, там some / any."
      },
      {
       "t": "There are … oranges.",
       "why": "Мн. ч. — *some oranges*."
      },
      {
       "t": "Can I have … water?",
       "why": "Неисчисляемое, просьба — *some water*."
      },
      {
       "t": "There isn't … juice.",
       "why": "Неисчисляемое, отрицание — *any juice*."
      },
      {
       "t": "Have we got … eggs?",
       "why": "Мн. ч., вопрос — *any eggs*."
      }
     ],
     "why": "*a / an* — только перед одной штукой: Is there an orange? В остальных — some / any.",
     "retry": {
      "q": "Где нужно some или any, а не a или an?",
      "cards": [
       {
        "t": "Would you like … crisps?",
        "ok": true,
        "why": "*crisps* — мн. ч., предложение — *some crisps*. В остальных — одна штука, там a / an."
       },
       {
        "t": "There is … onion.",
        "why": "Луковица одна — *an onion*."
       },
       {
        "t": "Is there … pencil?",
        "why": "Карандаш один — *a pencil*."
       },
       {
        "t": "There isn't … egg.",
        "why": "Яйцо одно — *an egg*."
       },
       {
        "t": "I've got … banana.",
        "why": "Банан один — *a banana*."
       }
      ],
      "why": "*some / any* — перед мн. ч. и неисчисляемыми: Would you like some crisps? В остальных — одна штука, там a / an."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и напиши его правильно.",
   "hint": "Одна штука — *a / an* в любом предложении. Просьба — *some*.",
   "items": [
    {
     "s": "Is there any apple in the bowl?",
     "bad": 2,
     "fix": [
      "an"
     ],
     "why": "Яблоко одно — *an apple*, и в вопросе тоже.",
     "wrong": [
      {
       "a": [
        "a"
       ],
       "why": "Перед гласным звуком — *an*: an apple."
      }
     ],
     "pick": {
      "3": "*apple* — одна штука, слово верное. Ошибка перед ним."
     },
     "retry": {
      "s": "There isn't any orange in my bag.",
      "bad": 2,
      "fix": [
       "an"
      ],
      "why": "Апельсин один — *an orange*, и в отрицании тоже.",
      "wrong": [
       {
        "a": [
         "a"
        ],
        "why": "Перед гласным звуком — *an*: an orange."
       }
      ],
      "pick": {
       "3": "*orange* — одна штука, слово верное. Ошибка перед ним."
      }
     }
    },
    {
     "s": "Can I have any lemonade, please?",
     "bad": 3,
     "fix": [
      "some"
     ],
     "why": "*Can I have…?* — просьба, в ней *some*.",
     "wrong": [
      {
       "a": [
        "a"
       ],
       "why": "*lemonade* — неисчисляемое, *a* не ставим. Просьба — *some*."
      }
     ],
     "pick": {
      "0": "*Can I have…?* — так и просят, верно. Ошибка в другом слове."
     },
     "retry": {
      "s": "Can I have any sugar, please?",
      "bad": 3,
      "fix": [
       "some"
      ],
      "why": "*Can I have…?* — просьба, в ней *some*.",
      "wrong": [
       {
        "a": [
         "a"
        ],
        "why": "*sugar* — неисчисляемое, *a* не ставим. Просьба — *some*."
       }
      ],
      "pick": {
       "0": "*Can I have…?* — так и просят, верно. Ошибка в другом слове."
      }
     }
    },
    {
     "s": "There isn't some sandwich for Tom.",
     "bad": 2,
     "fix": [
      "a"
     ],
     "why": "Бутерброд один — *a sandwich*, и в отрицании тоже.",
     "wrong": [
      {
       "a": [
        "any"
       ],
       "why": "*any* — с мн. ч. и неисчисляемыми. Sandwich — одна штука: *a sandwich*."
      }
     ],
     "pick": {
      "1": "*isn't* — верно. Ошибка в другом слове."
     },
     "retry": {
      "s": "Is there some banana for me?",
      "bad": 2,
      "fix": [
       "a"
      ],
      "why": "Банан один — *a banana*, и в вопросе тоже.",
      "wrong": [
       {
        "a": [
         "any"
        ],
        "why": "*any* — с мн. ч. и неисчисляемыми. Banana — одна штука: *a banana*."
       }
      ],
      "pick": {
       "0": "*Is there* — верно. Ошибка в другом слове."
      }
     }
    }
   ]
  }
 ]
};
