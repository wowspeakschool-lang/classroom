/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-some-any",
 "grade": 5,
 "group": "10+",
 "module": "Module 8 · Special days",
 "topic": "a/an/some/any",
 "title": "some / any: в утверждении, отрицании и вопросе",
 "video": "10+/10+/Food Quantifiers, countables-uncountables/video1675810654.mp4",
 "memo": {
  "rule": "*some* и *any* ставим перед мн. ч. (apples) и перед неисчисляемыми (jam), когда не говорим точное количество. В утверждении — *some*, в отрицании и вопросе — *any*.",
  "table": {
   "head": [
    "",
    "Мн. ч. (pencils)",
    "Неисчисляемые (jam)"
   ],
   "rows": [
    [
     "{g:+}",
     "There are {g:some} pencils.\nЕсть несколько карандашей.",
     "There is {g:some} jam.\nЕсть джем."
    ],
    [
     "{r:−}",
     "There aren't {r:any} pencils.\nКарандашей нет.",
     "There isn't {r:any} jam.\nДжема нет."
    ],
    [
     "{p:?}",
     "Are there {p:any} pencils?\nКарандаши есть?",
     "Is there {p:any} jam?\nДжем есть?"
    ]
   ]
  },
  "tables": [
   {
    "title": "То же с have got",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{g:+}",
      "We've got {g:some} eggs.\nУ нас есть яйца."
     ],
     [
      "{r:−}",
      "We haven't got {r:any} milk.\nУ нас нет молока."
     ],
     [
      "{p:?}",
      "Have we got {p:any} biscuits?\nУ нас есть печенье?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "There aren't some eggs.",
    "good": "There aren't any eggs.",
    "why": "В отрицании — *any*."
   },
   {
    "bad": "We've got any bread.",
    "good": "We've got some bread.",
    "why": "В утверждении — *some*."
   },
   {
    "bad": "Is there some juice in the fridge?",
    "good": "Is there any juice in the fridge?",
    "why": "Спрашиваем «есть ли?» — *any*."
   }
  ],
  "remember": "{g:+} — *some*. {r:−} и {p:?} — *any*.",
  "note": "В просьбе и предложении бывает some и в вопросе: Can I have some water? Об этом — в следующем уроке.",
  "examples": [
   {
    "en": "There are some sandwiches on the table.",
    "ru": "На столе есть бутерброды."
   },
   {
    "en": "We haven't got any milk.",
    "ru": "У нас нет молока."
   },
   {
    "en": "Are there any eggs in the fridge?",
    "ru": "В холодильнике есть яйца?"
   },
   {
    "en": "I've got some apples for you.",
    "ru": "У меня для тебя есть несколько яблок."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "some или any?",
   "say": "Разложи предложения: какое слово встанет на место пропуска.",
   "hint": "Смотри на тип предложения: утверждение — *some*; отрицание (isn't, aren't, haven't) и вопрос — *any*.",
   "items": [
    {
     "cols": [
      "*some*",
      "*any*"
     ],
     "why": "Утверждение — *some*. Отрицание и вопрос — *any*.",
     "cards": [
      {
       "t": "There are … biscuits in the box.",
       "c": 0,
       "why": "Утверждение: печенье есть — *some*."
      },
      {
       "t": "We've got … orange juice.",
       "c": 0,
       "why": "Утверждение: сок есть — *some*."
      },
      {
       "t": "I've got … sweets for you.",
       "c": 0,
       "why": "Утверждение — *some*."
      },
      {
       "t": "There isn't … butter.",
       "c": 1,
       "why": "*isn't* — отрицание, значит *any*."
      },
      {
       "t": "Have we got … eggs?",
       "c": 1,
       "why": "Вопрос — *any*."
      },
      {
       "t": "Are there … tomatoes?",
       "c": 1,
       "why": "Вопрос — *any*."
      },
      {
       "t": "My brother hasn't got … crisps.",
       "c": 1,
       "why": "*hasn't got* — отрицание, значит *any*."
      }
     ],
     "retry": {
      "cols": [
       "*some*",
       "*any*"
      ],
      "why": "Утверждение — *some*. Отрицание и вопрос — *any*.",
      "cards": [
       {
        "t": "There is … cheese on the pizza.",
        "c": 0,
        "why": "Утверждение: сыр есть — *some*."
       },
       {
        "t": "Mum has bought … balloons.",
        "c": 0,
        "why": "Утверждение — *some*."
       },
       {
        "t": "We've got … apples for the pie.",
        "c": 0,
        "why": "Утверждение — *some*."
       },
       {
        "t": "There aren't … candles.",
        "c": 1,
        "why": "*aren't* — отрицание, значит *any*."
       },
       {
        "t": "Is there … milk in the jug?",
        "c": 1,
        "why": "Вопрос — *any*."
       },
       {
        "t": "Have you got … biscuits?",
        "c": 1,
        "why": "Вопрос — *any*."
       },
       {
        "t": "We haven't got … sugar.",
        "c": 1,
        "why": "*haven't got* — отрицание, значит *any*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери слово",
   "hint": "Утверждение — *some*, отрицание и вопрос — *any*. *a* — только перед одной штукой (a cake).",
   "items": [
    {
     "q": "There's ___ lemonade in the fridge.",
     "opts": [
      {
       "t": "some",
       "ok": true,
       "why": "Утверждение: лимонад есть — *some*."
      },
      {
       "t": "any",
       "why": "*any* — для отрицаний и вопросов. А здесь утверждение: *some*."
      },
      {
       "t": "a",
       "why": "*a* — только перед одной штукой исчисляемого. Lemonade — неисчисляемое, так что *a* не подходит."
      }
     ],
     "retry": {
      "q": "Mum has bought ___ balloons for the party.",
      "opts": [
       {
        "t": "some",
        "ok": true,
        "why": "Утверждение: шарики купила — *some*."
       },
       {
        "t": "any",
        "why": "*any* — для отрицаний и вопросов. А здесь утверждение: *some*."
       },
       {
        "t": "a",
        "why": "*a* — только перед одной штукой. Balloons — мн. ч., так что *a* не подходит."
       }
      ]
     }
    },
    {
     "q": "We haven't got ___ flour for the cake.",
     "opts": [
      {
       "t": "any",
       "ok": true,
       "why": "*haven't got* — отрицание, значит *any*."
      },
      {
       "t": "some",
       "why": "*some* — для утверждений. Здесь отрицание (haven't got): *any*."
      },
      {
       "t": "a",
       "why": "*a* — только перед одной штукой исчисляемого. Flour — неисчисляемое, так что *a* не подходит."
      }
     ],
     "retry": {
      "q": "There isn't ___ sugar in my tea.",
      "opts": [
       {
        "t": "any",
        "ok": true,
        "why": "*isn't* — отрицание, значит *any*."
       },
       {
        "t": "some",
        "why": "*some* — для утверждений. Здесь отрицание (isn't): *any*."
       },
       {
        "t": "a",
        "why": "*a* — только перед одной штукой исчисляемого. Sugar — неисчисляемое, так что *a* не подходит."
       }
      ]
     }
    },
    {
     "q": "Are there ___ candles on the cake?",
     "opts": [
      {
       "t": "any",
       "ok": true,
       "why": "Вопрос: есть ли свечи? — *any*."
      },
      {
       "t": "some",
       "why": "Это вопрос «есть ли…?», а в таком вопросе — *any*."
      },
      {
       "t": "a",
       "why": "*a* — только перед одной штукой. Candles — мн. ч., так что *a* не подходит."
      }
     ],
     "retry": {
      "q": "Is there ___ cheese on the pizza?",
      "opts": [
       {
        "t": "any",
        "ok": true,
        "why": "Вопрос: есть ли сыр? — *any*."
       },
       {
        "t": "some",
        "why": "Это вопрос «есть ли…?», а в таком вопросе — *any*."
       },
       {
        "t": "a",
        "why": "*a* — только перед одной штукой исчисляемого. Cheese — неисчисляемое, так что *a* не подходит."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Всё готово к празднику?",
   "say": "Выбери some или any в каждой реплике.",
   "hint": "Утверждение — *some*. Отрицание (isn't, aren't, haven't) и вопрос — *any*.",
   "items": [
    {
     "names": [
      "Ben",
      "Kate"
     ],
     "scene": "Завтра у Бена день рождения. Бен и Кейт проверяют, всё ли готово.",
     "lines": [
      {
       "who": 0,
       "t": "Kate, is there ___ juice in the fridge?",
       "opts": [
        {
         "t": "any",
         "ok": true,
         "why": "Вопрос «есть ли?» — *any*."
        },
        {
         "t": "some",
         "why": "*some* — для утверждений. А здесь вопрос: *any*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, there's ___ orange juice.",
       "opts": [
        {
         "t": "some",
         "ok": true,
         "why": "Утверждение: сок есть — *some*."
        },
        {
         "t": "any",
         "why": "*any* — для отрицаний и вопросов. А здесь утверждение: *some*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! And have we got ___ crisps?",
       "opts": [
        {
         "t": "any",
         "ok": true,
         "why": "Вопрос — *any*."
        },
        {
         "t": "some",
         "why": "*some* — для утверждений. А здесь вопрос: *any*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, we haven't got ___ crisps. Let's buy some!",
       "opts": [
        {
         "t": "any",
         "ok": true,
         "why": "*haven't got* — отрицание, значит *any*."
        },
        {
         "t": "some",
         "why": "*some* — для утверждений. А здесь отрицание: *any*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK. Mum has made ___ sandwiches, so we're nearly ready!",
       "opts": [
        {
         "t": "some",
         "ok": true,
         "why": "Утверждение — *some*."
        },
        {
         "t": "any",
         "why": "*any* — для отрицаний и вопросов. А здесь утверждение: *some*."
        }
       ]
      }
     ],
     "why": "Утверждение — *some*. Отрицание (haven't got) и вопрос — *any*.",
     "retry": {
      "names": [
       "Lucy",
       "Tom"
      ],
      "scene": "Люси и Том собираются на пикник.",
      "lines": [
       {
        "who": 0,
        "t": "Tom, are there ___ apples in the basket?",
        "opts": [
         {
          "t": "any",
          "ok": true,
          "why": "Вопрос «есть ли?» — *any*."
         },
         {
          "t": "some",
          "why": "*some* — для утверждений. А здесь вопрос: *any*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, there are ___ apples and some bananas.",
        "opts": [
         {
          "t": "some",
          "ok": true,
          "why": "Утверждение: яблоки есть — *some*."
         },
         {
          "t": "any",
          "why": "*any* — для отрицаний и вопросов. А здесь утверждение: *some*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Have we got ___ water?",
        "opts": [
         {
          "t": "any",
          "ok": true,
          "why": "Вопрос — *any*."
         },
         {
          "t": "some",
          "why": "*some* — для утверждений. А здесь вопрос: *any*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, there isn't ___ water. I'll get a bottle.",
        "opts": [
         {
          "t": "any",
          "ok": true,
          "why": "*isn't* — отрицание, значит *any*."
         },
         {
          "t": "some",
          "why": "*some* — для утверждений. А здесь отрицание: *any*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And I've got ___ cheese sandwiches for us!",
        "opts": [
         {
          "t": "some",
          "ok": true,
          "why": "Утверждение — *some*."
         },
         {
          "t": "any",
          "why": "*any* — для отрицаний и вопросов. А здесь утверждение: *some*."
         }
        ]
       }
      ],
      "why": "Утверждение — *some*. Отрицание (isn't) и вопрос — *any*."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши some или any",
   "hint": "Утверждение — *some*. Отрицание (isn't, aren't, haven't, hasn't) и вопрос — *any*.",
   "items": [
    {
     "q": "There aren't ___ eggs in the fridge.",
     "answers": [
      "any"
     ],
     "why": "*aren't* — отрицание, значит *any*.",
     "wrong": [
      {
       "a": [
        "some"
       ],
       "why": "*some* — для утверждений. Здесь отрицание (aren't): *any*."
      }
     ],
     "other": "Впиши *some* или *any*: утверждение — some, отрицание и вопрос — any.",
     "retry": {
      "q": "We haven't got ___ cheese.",
      "answers": [
       "any"
      ],
      "why": "*haven't got* — отрицание, значит *any*.",
      "wrong": [
       {
        "a": [
         "some"
        ],
        "why": "*some* — для утверждений. Здесь отрицание (haven't got): *any*."
       }
      ],
      "other": "Впиши *some* или *any*: утверждение — some, отрицание и вопрос — any."
     }
    },
    {
     "q": "I've got ___ chocolate biscuits in my bag.",
     "answers": [
      "some"
     ],
     "why": "Утверждение: печенье есть — *some*.",
     "wrong": [
      {
       "a": [
        "any"
       ],
       "why": "*any* — для отрицаний и вопросов. А здесь утверждение: *some*."
      },
      {
       "a": [
        "a"
       ],
       "why": "*a* — только перед одной штукой, а biscuits — мн. ч.: *some*."
      }
     ],
     "other": "Впиши *some* или *any*: утверждение — some, отрицание и вопрос — any.",
     "retry": {
      "q": "There are ___ presents for you on the table.",
      "answers": [
       "some"
      ],
      "why": "Утверждение: подарки есть — *some*.",
      "wrong": [
       {
        "a": [
         "any"
        ],
        "why": "*any* — для отрицаний и вопросов. А здесь утверждение: *some*."
       },
       {
        "a": [
         "a"
        ],
        "why": "*a* — только перед одной штукой, а presents — мн. ч.: *some*."
       }
      ],
      "other": "Впиши *some* или *any*: утверждение — some, отрицание и вопрос — any."
     }
    },
    {
     "q": "Is there ___ rice in the cupboard?",
     "answers": [
      "any"
     ],
     "why": "Вопрос «есть ли?» — *any*.",
     "wrong": [
      {
       "a": [
        "some"
       ],
       "why": "Это вопрос «есть ли…?», а в таком вопросе — *any*."
      },
      {
       "a": [
        "a"
       ],
       "why": "*a* — только с исчисляемыми, а rice — неисчисляемое: *any*."
      }
     ],
     "other": "Впиши *some* или *any*: утверждение — some, отрицание и вопрос — any.",
     "retry": {
      "q": "Are there ___ biscuits in the box?",
      "answers": [
       "any"
      ],
      "why": "Вопрос «есть ли?» — *any*.",
      "wrong": [
       {
        "a": [
         "some"
        ],
        "why": "Это вопрос «есть ли…?», а в таком вопросе — *any*."
       },
       {
        "a": [
         "a"
        ],
        "why": "*a* — только перед одной штукой, а biscuits — мн. ч.: *any*."
       }
      ],
      "other": "Впиши *some* или *any*: утверждение — some, отрицание и вопрос — any."
     }
    },
    {
     "q": "Grandma made ___ pancakes for breakfast.",
     "answers": [
      "some"
     ],
     "why": "Утверждение — *some*.",
     "wrong": [
      {
       "a": [
        "any"
       ],
       "why": "*any* — для отрицаний и вопросов. А здесь утверждение: *some*."
      }
     ],
     "other": "Впиши *some* или *any*: утверждение — some, отрицание и вопрос — any.",
     "retry": {
      "q": "Dad bought ___ flowers for Mum.",
      "answers": [
       "some"
      ],
      "why": "Утверждение — *some*.",
      "wrong": [
       {
        "a": [
         "any"
        ],
        "why": "*any* — для отрицаний и вопросов. А здесь утверждение: *some*."
       }
      ],
      "other": "Впиши *some* или *any*: утверждение — some, отрицание и вопрос — any."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Проверь каждое some и any: утверждение — *some*, отрицание и вопрос — *any*.",
   "items": [
    {
     "task": "В тексте две ошибки: some или any стоит не на своём месте. Нажми на эти два слова.",
     "text": "We are making a cake. There is some flour, but there isn't some sugar. Have we got any eggs? Yes, we've got any eggs in the fridge.",
     "ok": [
      12,
      22
     ],
     "notes": {
      "7": "*There is some flour* — утверждение, *some* на месте.",
      "17": "*Have we got any eggs?* — вопрос, *any* на месте."
     },
     "why": "Ошибки: *isn't some* → isn't *any* (отрицание); *we've got any* → we've got *some* (утверждение).",
     "retry": {
      "task": "В тексте две ошибки: some или any стоит не на своём месте. Нажми на эти два слова.",
      "text": "Ben is having a party. There are any balloons in the room. Are there any presents? Yes, there are some presents on the table. But there aren't some candles for the cake!",
      "ok": [
       7,
       27
      ],
      "notes": {
       "14": "*Are there any presents?* — вопрос, *any* на месте.",
       "19": "*there are some presents* — утверждение, *some* на месте."
      },
      "why": "Ошибки: *There are any balloons* → There are *some* (утверждение); *aren't some* → aren't *any* (отрицание)."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Отрицание и вопрос",
   "say": "Напиши всё предложение целиком.",
   "hint": "В отрицании и вопросе *some* меняется на *any*. Is / are в вопросе выходит в начало.",
   "items": [
    {
     "src": "There is some milk in the jug.",
     "task": "Сделай отрицание.",
     "answers": [
      "There isn't any milk in the jug.",
      "There is not any milk in the jug.",
      "There is no milk in the jug.",
      "There's no milk in the jug."
     ],
     "why": "В отрицании *some* меняется на *any*: There isn't *any* milk.",
     "wrong": [
      {
       "a": [
        "There isn't some milk in the jug.",
        "There is not some milk in the jug."
       ],
       "why": "В отрицании *some* → *any*: There isn't any milk."
      },
      {
       "a": [
        "There aren't any milk in the jug."
       ],
       "why": "*milk* — неисчисляемое, с ним *is*: There isn't any milk."
      }
     ],
     "other": "Начни так: There isn't any … ",
     "retry": {
      "src": "There are some biscuits on the plate.",
      "task": "Сделай отрицание.",
      "answers": [
       "There aren't any biscuits on the plate.",
       "There are not any biscuits on the plate.",
       "There are no biscuits on the plate."
      ],
      "why": "В отрицании *some* меняется на *any*: There aren't *any* biscuits.",
      "wrong": [
       {
        "a": [
         "There aren't some biscuits on the plate.",
         "There are not some biscuits on the plate."
        ],
        "why": "В отрицании *some* → *any*: There aren't any biscuits."
       },
       {
        "a": [
         "There isn't any biscuits on the plate."
        ],
        "why": "*biscuits* — мн. ч., с ним *are*: There aren't any biscuits."
       }
      ],
      "other": "Начни так: There aren't any … "
     }
    },
    {
     "src": "There are some apples in the basket.",
     "task": "Задай вопрос: есть ли в корзине яблоки?",
     "answers": [
      "Are there any apples in the basket?"
     ],
     "why": "В вопросе *are* выходит вперёд, а *some* меняется на *any*: Are there *any* apples…?",
     "wrong": [
      {
       "a": [
        "Are there some apples in the basket?"
       ],
       "why": "В вопросе «есть ли?» *some* → *any*."
      },
      {
       "a": [
        "There are any apples in the basket?"
       ],
       "why": "В вопросе *are* ставим в начало: Are there any…?"
      }
     ],
     "other": "Начни так: Are there any … ",
     "retry": {
      "src": "There is some jam in the jar.",
      "task": "Задай вопрос: есть ли в банке джем?",
      "answers": [
       "Is there any jam in the jar?"
      ],
      "why": "В вопросе *is* выходит вперёд, а *some* меняется на *any*: Is there *any* jam…?",
      "wrong": [
       {
        "a": [
         "Is there some jam in the jar?"
        ],
        "why": "В вопросе «есть ли?» *some* → *any*."
       },
       {
        "a": [
         "There is any jam in the jar?"
        ],
        "why": "В вопросе *is* ставим в начало: Is there any…?"
       }
      ],
      "other": "Начни так: Is there any … "
     }
    },
    {
     "src": "We've got some bread.",
     "task": "Сделай отрицание.",
     "answers": [
      "We haven't got any bread.",
      "We have not got any bread.",
      "We've got no bread.",
      "We have got no bread."
     ],
     "why": "Отрицание с have got: *haven't got any*.",
     "wrong": [
      {
       "a": [
        "We haven't got some bread.",
        "We have not got some bread."
       ],
       "why": "В отрицании *some* → *any*: We haven't got any bread."
      },
      {
       "a": [
        "We don't have got any bread."
       ],
       "why": "С *have got* отрицание — *haven't got*: We haven't got any bread."
      }
     ],
     "other": "Начни так: We haven't got any … ",
     "retry": {
      "src": "She has got some sweets.",
      "task": "Сделай отрицание.",
      "answers": [
       "She hasn't got any sweets.",
       "She has not got any sweets.",
       "She's got no sweets.",
       "She has got no sweets."
      ],
      "why": "Отрицание с has got: *hasn't got any*.",
      "wrong": [
       {
        "a": [
         "She hasn't got some sweets.",
         "She has not got some sweets."
        ],
        "why": "В отрицании *some* → *any*: She hasn't got any sweets."
       },
       {
        "a": [
         "She haven't got any sweets."
        ],
        "why": "*She* — значит *hasn't got*: She hasn't got any sweets."
       }
      ],
      "other": "Начни так: She hasn't got any … "
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Определи, где утверждение, а где отрицание или вопрос. Утверждение — *some*, остальное — *any*.",
   "items": [
    {
     "q": "В каком предложении нужно some, а не any?",
     "cards": [
      {
       "t": "We've got … cakes.",
       "ok": true,
       "why": "Утверждение — здесь нужно *some*. В остальных отрицание или вопрос — там *any*."
      },
      {
       "t": "There aren't … cakes.",
       "why": "*aren't* — отрицание: *any*."
      },
      {
       "t": "Is there … tea?",
       "why": "Вопрос: *any*."
      },
      {
       "t": "Are there … biscuits?",
       "why": "Вопрос: *any*."
      },
      {
       "t": "I haven't got … juice.",
       "why": "*haven't got* — отрицание: *any*."
      }
     ],
     "why": "*some* — только в утверждении: We've got some cakes. В остальных — отрицание или вопрос, там *any*.",
     "retry": {
      "q": "В каком предложении нужно any, а не some?",
      "cards": [
       {
        "t": "There isn't … salt.",
        "ok": true,
        "why": "*isn't* — отрицание: здесь нужно *any*. В остальных утверждения — там *some*."
       },
       {
        "t": "There are … cakes on the table.",
        "why": "Утверждение: *some*."
       },
       {
        "t": "Mum bought … cheese.",
        "why": "Утверждение: *some*."
       },
       {
        "t": "We've got … oranges.",
        "why": "Утверждение: *some*."
       },
       {
        "t": "I've got … presents for you.",
        "why": "Утверждение: *some*."
       }
      ],
      "why": "*any* — в отрицании: There isn't any salt. Остальные — утверждения, там *some*."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Отрицание и вопрос — с *any*. В вопросе *is / are* стоит первым.",
   "items": [
    {
     "ru": "В холодильнике нет масла.",
     "words": [
      "there",
      "isn't",
      "any",
      "butter",
      "in",
      "the",
      "fridge"
     ],
     "extra": [
      "some"
     ],
     "answer": "There isn't any butter in the fridge.",
     "alt": ["In the fridge there isn't any butter."],
     "why": "Отрицание: *There isn't any* + неисчисляемое.",
     "extraWhy": {
      "some": "В отрицании (isn't) — *any*, а не some."
     },
     "other": "Начни с There isn't any.",
     "retry": {
      "ru": "На столе нет бутербродов.",
      "words": [
       "there",
       "aren't",
       "any",
       "sandwiches",
       "on",
       "the",
       "table"
      ],
      "extra": [
       "some"
      ],
      "answer": "There aren't any sandwiches on the table.",
      "alt": ["On the table there aren't any sandwiches."],
      "why": "Отрицание: *There aren't any* + мн. ч.",
      "extraWhy": {
       "some": "В отрицании (aren't) — *any*, а не some."
      },
      "other": "Начни с There aren't any."
     }
    },
    {
     "ru": "В шкафу есть печенье?",
     "words": [
      "are",
      "there",
      "any",
      "biscuits",
      "in",
      "the",
      "cupboard"
     ],
     "extra": [
      "some"
     ],
     "answer": "Are there any biscuits in the cupboard?",
     "why": "Вопрос: *Are there any* + мн. ч.",
     "extraWhy": {
      "some": "В вопросе «есть ли?» — *any*, а не some."
     },
     "other": "Начни с Are there any.",
     "retry": {
      "ru": "В кувшине есть лимонад?",
      "words": [
       "is",
       "there",
       "any",
       "lemonade",
       "in",
       "the",
       "jug"
      ],
      "extra": [
       "some"
      ],
      "answer": "Is there any lemonade in the jug?",
      "why": "Вопрос: *Is there any* + неисчисляемое.",
      "extraWhy": {
       "some": "В вопросе «есть ли?» — *any*, а не some."
      },
      "other": "Начни с Is there any."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Сначала реши, что это: утверждение, отрицание или вопрос. Утверждение — *some*, остальное — *any*.",
   "items": [
    {
     "q": "Правильно ли выбрано some или any?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "There are some oranges in the bowl.",
       "ok": true,
       "why": "Всё верно: утверждение — *some*.",
       "brief": "Утверждение — some."
      },
      {
       "s": "We haven't got some sugar.",
       "ok": false,
       "why": "*haven't got* — отрицание, нужно *any*: We haven't got any sugar.",
       "brief": "Отрицание — any."
      },
      {
       "s": "Is there any milk in the fridge?",
       "ok": true,
       "why": "Всё верно: вопрос — *any*.",
       "brief": "Вопрос — any."
      },
      {
       "s": "There isn't any bread.",
       "ok": true,
       "why": "Всё верно: отрицание — *any*.",
       "brief": "Отрицание — any."
      },
      {
       "s": "I've got any crisps.",
       "ok": false,
       "why": "Утверждение — нужно *some*: I've got some crisps.",
       "brief": "Утверждение — some."
      }
     ],
     "why": "Утверждение — *some*. Отрицание и вопрос — *any*.",
     "retry": {
      "q": "Правильно ли выбрано some или any?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "There aren't any eggs.",
        "ok": true,
        "why": "Всё верно: отрицание — *any*.",
        "brief": "Отрицание — any."
       },
       {
        "s": "There aren't some apples.",
        "ok": false,
        "why": "*aren't* — отрицание, нужно *any*: There aren't any apples.",
        "brief": "Отрицание — any."
       },
       {
        "s": "Mum has got some flowers.",
        "ok": true,
        "why": "Всё верно: утверждение — *some*.",
        "brief": "Утверждение — some."
       },
       {
        "s": "Have we got any jam?",
        "ok": true,
        "why": "Всё верно: вопрос — *any*.",
        "brief": "Вопрос — any."
       },
       {
        "s": "There is any cheese on the plate.",
        "ok": false,
        "why": "Утверждение — нужно *some*: There is some cheese on the plate.",
        "brief": "Утверждение — some."
       }
      ],
      "why": "Утверждение — *some*. Отрицание и вопрос — *any*."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и напиши его правильно.",
   "hint": "Утверждение — *some*. Отрицание и вопрос — *any*.",
   "items": [
    {
     "s": "There aren't some sandwiches on the plate.",
     "bad": 2,
     "fix": [
      "any"
     ],
     "why": "*aren't* — отрицание, значит *any*: There aren't any sandwiches.",
     "wrong": [
      {
       "a": [
        "no"
       ],
       "why": "*aren't* уже значит «нет», второе отрицание не нужно: aren't *any*."
      }
     ],
     "pick": {
      "1": "*aren't* — верно: бутербродов нет. Ошибка в другом слове."
     },
     "retry": {
      "s": "There aren't some candles on the cake.",
      "bad": 2,
      "fix": [
       "any"
      ],
      "why": "*aren't* — отрицание, значит *any*: There aren't any candles.",
      "wrong": [
       {
        "a": [
         "no"
        ],
        "why": "*aren't* уже значит «нет», второе отрицание не нужно: aren't *any*."
       }
      ],
      "pick": {
       "1": "*aren't* — верно: свечей нет. Ошибка в другом слове."
      }
     }
    },
    {
     "s": "We've got any oranges for the salad.",
     "bad": 2,
     "fix": [
      "some"
     ],
     "why": "Утверждение — *some*: We've got some oranges.",
     "wrong": [
      {
       "a": [
        "a"
       ],
       "why": "*a* — только перед одной штукой, а oranges — мн. ч.: *some*."
      }
     ],
     "pick": {
      "0": "*We've got* — верно. Ошибка в другом слове."
     },
     "retry": {
      "s": "I've got any presents for you.",
      "bad": 2,
      "fix": [
       "some"
      ],
      "why": "Утверждение — *some*: I've got some presents.",
      "wrong": [
       {
        "a": [
         "a"
        ],
        "why": "*a* — только перед одной штукой, а presents — мн. ч.: *some*."
       }
      ],
      "pick": {
       "0": "*I've got* — верно. Ошибка в другом слове."
      }
     }
    },
    {
     "s": "There is some milk, but there isn't some juice.",
     "bad": 7,
     "fix": [
      "any"
     ],
     "why": "*isn't* — отрицание: there isn't *any* juice.",
     "wrong": [
      {
       "a": [
        "no"
       ],
       "why": "*isn't* уже значит «нет», второе отрицание не нужно: isn't *any*."
      }
     ],
     "pick": {
      "2": "*There is some milk* — утверждение, *some* на месте. Ошибка во второй части."
     },
     "retry": {
      "s": "There are some apples, but there aren't some pears.",
      "bad": 7,
      "fix": [
       "any"
      ],
      "why": "*aren't* — отрицание: there aren't *any* pears.",
      "wrong": [
       {
        "a": [
         "no"
        ],
        "why": "*aren't* уже значит «нет», второе отрицание не нужно: aren't *any*."
       }
      ],
      "pick": {
       "2": "*There are some apples* — утверждение, *some* на месте. Ошибка во второй части."
      }
     }
    }
   ]
  }
 ]
};
