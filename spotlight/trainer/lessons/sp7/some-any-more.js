/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-some-any-more",
 "grade": 7,
 "group": "10+",
 "module": "Module 9 · Shopping time",
 "topic": "a/an/some/any",
 "title": "a/an или some/any? Would you like some…?",
 "memo": {
  "rule": "С *одной штукой* (исчисляемое в ед. ч.) — *a/an* в любом предложении: в утверждении, отрицании и вопросе. *some/any* — с мн. ч. и неисчисляемыми. В просьбе и предложении (Can I have…? Would you like…?) — *some*, хотя это вопрос.",
  "table": {
   "head": [
    "",
    "Одна штука",
    "Мн. ч. и неисчисл."
   ],
   "rows": [
    [
     "{g:+}",
     "There's {b:a} banana.\nЕсть банан.",
     "There are {g:some} bananas.\nЕсть бананы."
    ],
    [
     "{r:−}",
     "There isn't {b:an} apple.\nЯблока нет.",
     "There isn't {r:any} milk.\nМолока нет."
    ],
    [
     "{p:?}",
     "Is there {b:an} egg?\nЕсть яйцо?",
     "Are there {p:any} eggs?\nЯйца есть?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Просишь или угощаешь — some",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "Просьба",
      "Can I have {g:some} juice, please?\nМожно мне сока, пожалуйста?"
     ],
     [
      "Предложение",
      "Would you like {g:some} tea?\nХочешь чаю?"
     ],
     [
      "Вопрос «есть ли?»",
      "Is there {p:any} tea?\nЧай есть?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Is there any banana?",
    "good": "Is there a banana?",
    "why": "Одна штука — *a/an* и в вопросе."
   },
   {
    "bad": "There isn't any sandwich.",
    "good": "There isn't a sandwich.",
    "why": "Одна штука — *a/an* и в отрицании."
   },
   {
    "bad": "Can I have any water, please?",
    "good": "Can I have some water, please?",
    "why": "Просьба — *some*."
   }
  ],
  "remember": "Одна штука — {b:a/an} всегда. Просишь или угощаешь — {g:some}.",
  "examples": [
   {
    "en": "Would you like some tea?",
    "ru": "Хочешь чаю?"
   },
   {
    "en": "Can I have some apple juice, please?",
    "ru": "Можно мне яблочного сока, пожалуйста?"
   },
   {
    "en": "Is there an orange in the bag?",
    "ru": "В пакете есть апельсин?"
   },
   {
    "en": "There isn't a pen on my desk.",
    "ru": "На моей парте нет ручки."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "a/an, some или any?",
   "hint": "Одна штука исчисляемого — *a/an* в любом предложении. Мн. ч. и неисчисляемые: утверждение — *some*, отрицание и вопрос — *any*.",
   "items": [
    {
     "q": "Is there ___ orange in the bag?",
     "opts": [
      {
       "t": "an",
       "ok": true,
       "why": "Апельсин — одна штука: *an* (orange начинается с гласного звука). a/an бывает и в вопросе."
      },
      {
       "t": "any",
       "why": "*any* — с мн. ч. и неисчисляемыми. Здесь одна штука (исчисляемое в ед. ч.) — нужно *a/an* в любом предложении."
      },
      {
       "t": "some",
       "why": "*some* — с мн. ч. и неисчисляемыми. Здесь одна штука (исчисляемое в ед. ч.) — нужно *a/an* в любом предложении."
      }
     ],
     "retry": {
      "q": "Is there ___ egg in the fridge?",
      "opts": [
       {
        "t": "an",
        "ok": true,
        "why": "Яйцо — одна штука: *an* (egg начинается с гласного звука). a/an бывает и в вопросе."
       },
       {
        "t": "any",
        "why": "*any* — с мн. ч. и неисчисляемыми. Здесь одна штука (исчисляемое в ед. ч.) — нужно *a/an* в любом предложении."
       },
       {
        "t": "some",
        "why": "*some* — с мн. ч. и неисчисляемыми. Здесь одна штука (исчисляемое в ед. ч.) — нужно *a/an* в любом предложении."
       }
      ]
     }
    },
    {
     "q": "There isn't ___ sandwich in my lunch box!",
     "opts": [
      {
       "t": "a",
       "ok": true,
       "why": "Бутерброд — одна штука: *a*. a/an бывает и в отрицании."
      },
      {
       "t": "any",
       "why": "*any* — с мн. ч. и неисчисляемыми. Здесь одна штука (исчисляемое в ед. ч.) — нужно *a/an* в любом предложении."
      },
      {
       "t": "some",
       "why": "*some* — для утверждений с мн. ч. и неисчисляемыми. Здесь одна штука (исчисляемое в ед. ч.) — нужно *a/an* в любом предложении."
      }
     ],
     "retry": {
      "q": "There isn't ___ shop in our village.",
      "opts": [
       {
        "t": "a",
        "ok": true,
        "why": "Магазин — одна штука: *a*. a/an бывает и в отрицании."
       },
       {
        "t": "any",
        "why": "*any* — с мн. ч. и неисчисляемыми. Здесь одна штука (исчисляемое в ед. ч.) — нужно *a/an* в любом предложении."
       },
       {
        "t": "some",
        "why": "*some* — для утверждений с мн. ч. и неисчисляемыми. Здесь одна штука (исчисляемое в ед. ч.) — нужно *a/an* в любом предложении."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что сказать?",
   "say": "Соедини ситуацию с фразой.",
   "hint": "Просьба и предложение — *some*. Вопрос «есть ли?» — *any* или, если штука одна, *a/an*.",
   "items": [
    {
     "pairs": [
      {
       "l": "Ты угощаешь гостя чаем.",
       "r": "Would you like some tea?",
       "why": "Предлагаем — *some*."
      },
      {
       "l": "Ты просишь в кафе сок.",
       "r": "Can I have some juice, please?",
       "why": "Просим — *some*."
      },
      {
       "l": "Ты спрашиваешь, есть ли дома молоко.",
       "r": "Is there any milk?",
       "why": "Просто спрашиваем «есть ли?» — *any*."
      },
      {
       "l": "Ты спрашиваешь, есть ли в сумке яблоко.",
       "r": "Is there an apple in the bag?",
       "why": "Одно яблоко — *an* и в вопросе."
      },
      {
       "l": "Ты говоришь, что хлеба нет.",
       "r": "There isn't any bread.",
       "why": "Отрицание, хлеб неисчисляемый — *any*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Ты угощаешь друга печеньем.",
        "r": "Would you like some biscuits?",
        "why": "Предлагаем — *some*."
       },
       {
        "l": "Ты просишь у мамы воды.",
        "r": "Can I have some water, please?",
        "why": "Просим — *some*."
       },
       {
        "l": "Ты спрашиваешь, есть ли дома сыр.",
        "r": "Is there any cheese?",
        "why": "Просто спрашиваем «есть ли?» — *any*."
       },
       {
        "l": "Ты спрашиваешь, есть ли в холодильнике лимон.",
        "r": "Is there a lemon in the fridge?",
        "why": "Один лимон — *a* и в вопросе."
       },
       {
        "l": "Ты говоришь, что сахара нет.",
        "r": "There isn't any sugar.",
        "why": "Отрицание, сахар неисчисляемый — *any*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В кафе",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Просьба и предложение — *some*. Одна штука — *a/an*. Отрицание с мн. ч. и неисчисляемыми — *any*.",
   "items": [
    {
     "names": [
      "Waiter",
      "Nick"
     ],
     "scene": "Ник зашёл в кафе после школы. Официант принимает заказ.",
     "lines": [
      {
       "who": 0,
       "t": "Hello! Would you like ___ tea?",
       "opts": [
        {
         "t": "some",
         "ok": true,
         "why": "Официант *предлагает* — *some*, хотя это вопрос."
        },
        {
         "t": "any",
         "why": "Это просьба или предложение (Can I have…? Would you like…?) — здесь *some*, хотя это вопрос."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, thank you. Can I have ___ orange juice, please?",
       "opts": [
        {
         "t": "some",
         "ok": true,
         "why": "Ник *просит* — *some*, хотя это вопрос."
        },
        {
         "t": "any",
         "why": "Это просьба или предложение (Can I have…? Would you like…?) — здесь *some*, хотя это вопрос."
        }
       ]
      },
      {
       "who": 0,
       "t": "Of course. Would you like something to eat?"
      },
      {
       "who": 1,
       "t": "Yes. Have you got ___ cheese sandwich?",
       "opts": [
        {
         "t": "a",
         "ok": true,
         "why": "Бутерброд — одна штука: *a*, и в вопросе тоже."
        },
        {
         "t": "any",
         "why": "*any* — с мн. ч. и неисчисляемыми. Здесь одна штука (исчисляемое в ед. ч.) — нужно *a/an* в любом предложении."
        },
        {
         "t": "some",
         "why": "*some* — с мн. ч. и неисчисляемыми. Здесь одна штука (исчисляемое в ед. ч.) — нужно *a/an* в любом предложении."
        }
       ]
      },
      {
       "who": 0,
       "t": "Sorry, there isn't ___ cheese today. But we've got chicken sandwiches.",
       "opts": [
        {
         "t": "any",
         "ok": true,
         "why": "Отрицание, cheese — неисчисляемое: *any*."
        },
        {
         "t": "a",
         "why": "cheese — неисчисляемое. *a/an* — только перед одной штукой исчисляемого. Здесь отрицание: *any*."
        },
        {
         "t": "some",
         "why": "*some* — для утверждений. Здесь отрицание: *any*."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK, a chicken sandwich, please!"
      }
     ],
     "why": "Просьба и предложение — *some*. Одна штука — *a/an*. Отрицание с неисчисляемым — *any*.",
     "retry": {
      "names": [
       "Grandma",
       "Lucy"
      ],
      "scene": "Люси пришла в гости к бабушке.",
      "lines": [
       {
        "who": 0,
        "t": "Lucy, darling! Would you like ___ lemonade?",
        "opts": [
         {
          "t": "some",
          "ok": true,
          "why": "Бабушка *предлагает* — *some*, хотя это вопрос."
         },
         {
          "t": "any",
          "why": "Это просьба или предложение (Can I have…? Would you like…?) — здесь *some*, хотя это вопрос."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, please! And can I have ___ biscuits too?",
        "opts": [
         {
          "t": "some",
          "ok": true,
          "why": "Люси *просит* — *some*, хотя это вопрос."
         },
         {
          "t": "any",
          "why": "Это просьба или предложение (Can I have…? Would you like…?) — здесь *some*, хотя это вопрос."
         },
         {
          "t": "a",
          "why": "biscuits — мн. ч. *a/an* — только перед одной штукой исчисляемого. Просьба — *some*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Of course. Oh, and I've made something special for you."
       },
       {
        "who": 1,
        "t": "Is it ___ apple pie?",
        "opts": [
         {
          "t": "an",
          "ok": true,
          "why": "Пирог — одна штука: *an* (apple начинается с гласного звука), и в вопросе тоже."
         },
         {
          "t": "any",
          "why": "*any* — с мн. ч. и неисчисляемыми. Здесь одна штука (исчисляемое в ед. ч.) — нужно *a/an* в любом предложении."
         },
         {
          "t": "some",
          "why": "*some* — с мн. ч. и неисчисляемыми. Здесь одна штука (исчисляемое в ед. ч.) — нужно *a/an* в любом предложении."
         }
        ]
       },
       {
        "who": 0,
        "t": "No, there weren't ___ apples in the shop. It's a cherry pie!",
        "opts": [
         {
          "t": "any",
          "ok": true,
          "why": "Отрицание, apples — мн. ч.: *any*."
         },
         {
          "t": "an",
          "why": "apples — мн. ч. *a/an* — только перед одной штукой исчисляемого. Здесь отрицание: *any*."
         },
         {
          "t": "some",
          "why": "*some* — для утверждений. Здесь отрицание: *any*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yummy! I love cherries!"
       }
      ],
      "why": "Просьба и предложение — *some*. Одна штука — *a/an*. Отрицание с мн. ч. — *any*."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши a, an, some или any",
   "hint": "Одна штука — *a/an*. Просьба и предложение — *some*. Отрицание и обычный вопрос с мн. ч. и неисчисляемыми — *any*.",
   "items": [
    {
     "q": "Would you like ___ biscuits?",
     "answers": [
      "some"
     ],
     "why": "Предлагаем — *some*, хотя это вопрос.",
     "wrong": [
      {
       "a": [
        "any"
       ],
       "why": "Это просьба или предложение (Can I have…? Would you like…?) — здесь *some*, хотя это вопрос."
      },
      {
       "a": [
        "a",
        "an"
       ],
       "why": "biscuits — мн. ч. *a/an* — только перед одной штукой исчисляемого."
      }
     ],
     "other": "Впиши *a*, *an*, *some* или *any*.",
     "retry": {
      "q": "Would you like ___ grapes?",
      "answers": [
       "some"
      ],
      "why": "Предлагаем — *some*, хотя это вопрос.",
      "wrong": [
       {
        "a": [
         "any"
        ],
        "why": "Это просьба или предложение (Can I have…? Would you like…?) — здесь *some*, хотя это вопрос."
       },
       {
        "a": [
         "a",
         "an"
        ],
        "why": "grapes — мн. ч. *a/an* — только перед одной штукой исчисляемого."
       }
      ],
      "other": "Впиши *a*, *an*, *some* или *any*."
     }
    },
    {
     "q": "There isn't ___ egg in the fridge.",
     "answers": [
      "an"
     ],
     "why": "Одно яйцо — *an* (egg начинается с гласного звука), и в отрицании тоже.",
     "wrong": [
      {
       "a": [
        "any",
        "some"
       ],
       "why": "Здесь одна штука (исчисляемое в ед. ч.) — нужно *a/an* в любом предложении."
      },
      {
       "a": [
        "a"
       ],
       "why": "egg начинается с гласного звука — нужно *an*."
      }
     ],
     "other": "Впиши *a*, *an*, *some* или *any*.",
     "retry": {
      "q": "Is there ___ onion in the basket?",
      "answers": [
       "an"
      ],
      "why": "Одна луковица — *an* (onion начинается с гласного звука), и в вопросе тоже.",
      "wrong": [
       {
        "a": [
         "any",
         "some"
        ],
        "why": "Здесь одна штука (исчисляемое в ед. ч.) — нужно *a/an* в любом предложении."
       },
       {
        "a": [
         "a"
        ],
        "why": "onion начинается с гласного звука — нужно *an*."
       }
      ],
      "other": "Впиши *a*, *an*, *some* или *any*."
     }
    },
    {
     "q": "Can I have ___ water, please?",
     "answers": [
      "some"
     ],
     "why": "Просим — *some*, хотя это вопрос.",
     "wrong": [
      {
       "a": [
        "any"
       ],
       "why": "Это просьба или предложение (Can I have…? Would you like…?) — здесь *some*, хотя это вопрос."
      },
      {
       "a": [
        "a",
        "an"
       ],
       "why": "water — неисчисляемое. *a/an* — только перед одной штукой исчисляемого."
      }
     ],
     "other": "Впиши *a*, *an*, *some* или *any*.",
     "retry": {
      "q": "Can I have ___ cheese, please?",
      "answers": [
       "some"
      ],
      "why": "Просим — *some*, хотя это вопрос.",
      "wrong": [
       {
        "a": [
         "any"
        ],
        "why": "Это просьба или предложение (Can I have…? Would you like…?) — здесь *some*, хотя это вопрос."
       },
       {
        "a": [
         "a",
         "an"
        ],
        "why": "cheese — неисчисляемое. *a/an* — только перед одной штукой исчисляемого."
       }
      ],
      "other": "Впиши *a*, *an*, *some* или *any*."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Просьба — *some*. Одна штука — *a/an*. Утверждение — *some*, отрицание и вопрос «есть ли?» — *any*.",
   "items": [
    {
     "task": "Том на кухне с мамой. В разговоре две ошибки — нажми на два неверных слова.",
     "text": "Mum, can I have any juice, please? There isn't any juice, but there's some milk. Is there a banana? No, but there are any apples.",
     "ok": [
      4,
      23
     ],
     "notes": {
      "9": "*There isn't any juice* — верно: отрицание.",
      "13": "*there's some milk* — верно: утверждение.",
      "17": "*a banana* — верно: одна штука, a и в вопросе."
     },
     "why": "Ошибки: *can I have any* → can I have *some* (просьба); *there are any apples* → there are *some* apples (утверждение).",
     "retry": {
      "task": "Эмма собирает рюкзак в поход. В разговоре две ошибки — нажми на два неверных слова.",
      "text": "Dad, is there any torch in the cupboard? Yes, there's a torch on the top shelf. Would you like any sandwiches for the trip? Yes, please! And can I have some water?",
      "ok": [
       3,
       19
      ],
      "notes": {
       "10": "*a torch* — верно: одна штука.",
       "30": "*can I have some water* — верно: просьба."
      },
      "why": "Ошибки: *is there any torch* → is there *a* torch (фонарик — одна штука); *Would you like any* → Would you like *some* (предложение)."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "a/an, some или any?",
   "say": "Разложи карточки: какое слово встанет на место пропуска.",
   "hint": "Одна штука — *a/an*. Просьба, предложение и утверждение — *some*. Отрицание и вопрос «есть ли?» — *any*.",
   "items": [
    {
     "cols": [
      "*a / an*",
      "*some*",
      "*any*"
     ],
     "why": "Одна штука — a/an всегда. Просьба, предложение, утверждение — some. Отрицание и вопрос «есть ли?» — any.",
     "cards": [
      {
       "t": "There's … egg in the fridge.",
       "c": 0,
       "why": "Одно яйцо — an."
      },
      {
       "t": "Is there … banana?",
       "c": 0,
       "why": "Один банан — a, и в вопросе тоже."
      },
      {
       "t": "Would you like … lemonade?",
       "c": 1,
       "why": "Предложение — some."
      },
      {
       "t": "Can I have … water, please?",
       "c": 1,
       "why": "Просьба — some."
      },
      {
       "t": "Are there … tomatoes?",
       "c": 2,
       "why": "Вопрос «есть ли?», мн. ч. — any."
      },
      {
       "t": "There aren't … biscuits.",
       "c": 2,
       "why": "Отрицание, мн. ч. — any."
      }
     ],
     "retry": {
      "cols": [
       "*a / an*",
       "*some*",
       "*any*"
      ],
      "why": "Одна штука — a/an всегда. Просьба, предложение, утверждение — some. Отрицание и вопрос «есть ли?» — any.",
      "cards": [
       {
        "t": "There isn't … orange.",
        "c": 0,
        "why": "Один апельсин — an, и в отрицании тоже."
       },
       {
        "t": "Have you got … pen?",
        "c": 0,
        "why": "Одна ручка — a, и в вопросе тоже."
       },
       {
        "t": "Would you like … popcorn?",
        "c": 1,
        "why": "Предложение — some."
       },
       {
        "t": "Can I have … milk, please?",
        "c": 1,
        "why": "Просьба — some."
       },
       {
        "t": "Is there … sugar?",
        "c": 2,
        "why": "Вопрос «есть ли?», неисчисляемое — any."
       },
       {
        "t": "We haven't got … bread.",
        "c": 2,
        "why": "Отрицание, неисчисляемое — any."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи вежливо",
   "say": "Напиши всё предложение целиком.",
   "hint": "Просьба — *Can I have some …, please?* Предложение — *Would you like some …?*",
   "items": [
    {
     "src": "I want some water.",
     "task": "Вежливо попроси. Начни с Can I have …",
     "answers": [
      "Can I have some water, please?",
      "Can I have some water?"
     ],
     "why": "Просьба — *some*, хотя это вопрос.",
     "wrong": [
      {
       "a": [
        "Can I have any water, please?",
        "Can I have any water?"
       ],
       "why": "Это просьба или предложение (Can I have…? Would you like…?) — здесь *some*, хотя это вопрос."
      },
      {
       "a": [
        "Can I have a water, please?",
        "Can I have a water?"
       ],
       "why": "water — неисчисляемое. *a/an* — только перед одной штукой исчисляемого."
      }
     ],
     "other": "Начни так: Can I have some …",
     "retry": {
      "src": "I want some milk.",
      "task": "Вежливо попроси. Начни с Can I have …",
      "answers": [
       "Can I have some milk, please?",
       "Can I have some milk?"
      ],
      "why": "Просьба — *some*, хотя это вопрос.",
      "wrong": [
       {
        "a": [
         "Can I have any milk, please?",
         "Can I have any milk?"
        ],
        "why": "Это просьба или предложение (Can I have…? Would you like…?) — здесь *some*, хотя это вопрос."
       },
       {
        "a": [
         "Can I have a milk, please?",
         "Can I have a milk?"
        ],
        "why": "milk — неисчисляемое. *a/an* — только перед одной штукой исчисляемого."
       }
      ],
      "other": "Начни так: Can I have some …"
     }
    },
    {
     "src": "Ты угощаешь друга супом (soup).",
     "task": "Предложи. Начни с Would you like …",
     "answers": [
      "Would you like some soup?"
     ],
     "why": "Предложение — *some*, хотя это вопрос.",
     "wrong": [
      {
       "a": [
        "Would you like any soup?"
       ],
       "why": "Это просьба или предложение (Can I have…? Would you like…?) — здесь *some*, хотя это вопрос."
      }
     ],
     "other": "Начни так: Would you like some …",
     "retry": {
      "src": "Ты угощаешь гостя чаем (tea).",
      "task": "Предложи. Начни с Would you like …",
      "answers": [
       "Would you like some tea?"
      ],
      "why": "Предложение — *some*, хотя это вопрос.",
      "wrong": [
       {
        "a": [
         "Would you like any tea?"
        ],
        "why": "Это просьба или предложение (Can I have…? Would you like…?) — здесь *some*, хотя это вопрос."
       }
      ],
      "other": "Начни так: Would you like some …"
     }
    },
    {
     "src": "There's a pen on the desk.",
     "task": "Задай вопрос: «есть ли…?»",
     "answers": [
      "Is there a pen on the desk?"
     ],
     "why": "Одна ручка — *a* остаётся и в вопросе: Is there a pen…?",
     "wrong": [
      {
       "a": [
        "Is there any pen on the desk?",
        "Is there some pen on the desk?"
       ],
       "why": "Здесь одна штука (исчисляемое в ед. ч.) — нужно *a/an* в любом предложении."
      },
      {
       "a": [
        "There is a pen on the desk?"
       ],
       "why": "В вопросе *is* выходит в начало: Is there…?"
      }
     ],
     "other": "Начни так: Is there …",
     "retry": {
      "src": "There's an apple in my bag.",
      "task": "Задай вопрос: «есть ли…?»",
      "answers": [
       "Is there an apple in my bag?",
       "Is there an apple in your bag?"
      ],
      "why": "Одно яблоко — *an* остаётся и в вопросе: Is there an apple…?",
      "wrong": [
       {
        "a": [
         "Is there any apple in my bag?",
         "Is there some apple in my bag?",
         "Is there any apple in your bag?"
        ],
        "why": "Здесь одна штука (исчисляемое в ед. ч.) — нужно *a/an* в любом предложении."
       },
       {
        "a": [
         "There is an apple in my bag?",
         "There is an apple in your bag?"
        ],
        "why": "В вопросе *is* выходит в начало: Is there…?"
       }
      ],
      "other": "Начни так: Is there …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Одна штука — *a/an* всегда. Просьба и предложение — *some*. Обычный вопрос «есть ли?» — *any*.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Would you like some cake?",
       "ok": true,
       "why": "Всё верно: предложение — *some*.",
       "brief": "Предложение — some."
      },
      {
       "s": "Is there any sandwich in the bag?",
       "ok": false,
       "why": "Бутерброд — одна штука: Is there *a* sandwich in the bag?",
       "brief": "Одна штука — a."
      },
      {
       "s": "Can I have some lemonade, please?",
       "ok": true,
       "why": "Всё верно: просьба — *some*.",
       "brief": "Просьба — some."
      },
      {
       "s": "There isn't an umbrella in the car.",
       "ok": true,
       "why": "Всё верно: один зонт — *an* и в отрицании.",
       "brief": "Одна штука — an."
      },
      {
       "s": "Would you like any chips?",
       "ok": false,
       "why": "Предложение — *some*: Would you like some chips?",
       "brief": "Предложение — some."
      }
     ],
     "why": "Одна штука — a/an. Просьба и предложение — some.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Can I have some bread, please?",
        "ok": true,
        "why": "Всё верно: просьба — *some*.",
        "brief": "Просьба — some."
       },
       {
        "s": "There isn't any apple on the plate.",
        "ok": false,
        "why": "Яблоко — одна штука: There isn't *an* apple on the plate.",
        "brief": "Одна штука — an."
       },
       {
        "s": "Would you like some grapes?",
        "ok": true,
        "why": "Всё верно: предложение — *some*.",
        "brief": "Предложение — some."
       },
       {
        "s": "Is there a bus stop near here?",
        "ok": true,
        "why": "Всё верно: одна остановка — *a* и в вопросе.",
        "brief": "Одна штука — a."
       },
       {
        "s": "Can I have any ice cream, please?",
        "ok": false,
        "why": "Просьба — *some*: Can I have some ice cream, please?",
        "brief": "Просьба — some."
       }
      ],
      "why": "Одна штука — a/an. Просьба и предложение — some."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Просьба и предложение — *some*. Обычный вопрос «есть ли?» — *any*.",
   "items": [
    {
     "q": "В каком вопросе на месте пропуска нужно any, а не some?",
     "cards": [
      {
       "t": "Is there … sugar in the bowl?",
       "ok": true,
       "why": "Это просто вопрос «есть ли?» — *any*. В остальных просят или предлагают — *some*."
      },
      {
       "t": "Would you like … tea?",
       "why": "Предложение — some."
      },
      {
       "t": "Can I have … sugar, please?",
       "why": "Просьба — some."
      },
      {
       "t": "Would you like … crisps?",
       "why": "Предложение — some."
      },
      {
       "t": "Can I have … jam, please?",
       "why": "Просьба — some."
      }
     ],
     "why": "Просьба и предложение — some. Обычный вопрос «есть ли?» — any.",
     "retry": {
      "q": "В каком вопросе на месте пропуска нужно any, а не some?",
      "cards": [
       {
        "t": "Are there … bananas in the kitchen?",
        "ok": true,
        "why": "Это просто вопрос «есть ли?» — *any*. В остальных просят или предлагают — *some*."
       },
       {
        "t": "Would you like … soup?",
        "why": "Предложение — some."
       },
       {
        "t": "Can I have … rice, please?",
        "why": "Просьба — some."
       },
       {
        "t": "Would you like … strawberries?",
        "why": "Предложение — some."
       },
       {
        "t": "Can I have … milk, please?",
        "why": "Просьба — some."
       }
      ],
      "why": "Просьба и предложение — some. Обычный вопрос «есть ли?» — any."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и напиши его правильно.",
   "hint": "Просишь или угощаешь — *some*. Одна штука — *a/an* в любом предложении.",
   "items": [
    {
     "s": "Can I have any cheese, please?",
     "bad": 3,
     "fix": [
      "some"
     ],
     "why": "Это просьба или предложение (Can I have…? Would you like…?) — здесь *some*, хотя это вопрос.",
     "retry": {
      "s": "Would you like any soup?",
      "bad": 3,
      "fix": [
       "some"
      ],
      "why": "Это просьба или предложение (Can I have…? Would you like…?) — здесь *some*, хотя это вопрос."
     }
    },
    {
     "s": "There isn't any sandwich for me.",
     "bad": 2,
     "fix": [
      "a"
     ],
     "why": "Бутерброд — одна штука: There isn't *a* sandwich.",
     "wrong": [
      {
       "a": [
        "an"
       ],
       "why": "sandwich начинается с согласного звука — нужно *a*."
      }
     ],
     "retry": {
      "s": "Is there any umbrella in the car?",
      "bad": 2,
      "fix": [
       "an"
      ],
      "why": "Зонт — одна штука: Is there *an* umbrella?",
      "wrong": [
       {
        "a": [
         "a"
        ],
        "why": "umbrella начинается с гласного звука — нужно *an*."
       }
      ]
     }
    }
   ]
  }
 ]
};
