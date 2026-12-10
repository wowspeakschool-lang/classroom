/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-comparatives-adverbs",
 "grade": 5,
 "group": "10+",
 "module": "Module 6 · Round the clock",
 "topic": "Comparatives & Superlatives",
 "title": "Comparatives & Superlatives: наречия — faster, more slowly, better",
 "video": "10+/10+/Adverb comparatives  + landmarks/17.07 Adverb comparatives  + landmarks.mp4",
 "memo": {
  "rule": "Сравниваем, *как* кто-то что-то делает: бегает {b:быстрее}, говорит {o:медленнее}, поёт {p:лучше}.",
  "table": {
   "head": [
    "Как?",
    "Сравниваем двоих",
    "Сравниваем со всеми"
   ],
   "rows": [
    [
     "fast — быстро\nhard, early, late, high, near",
     "fast{b:er}\nбыстрее",
     "fast{b:est}\nбыстрее всех"
    ],
    [
     "slowly — медленно\ncarefully, quietly",
     "{o:more} slowly\nмедленнее",
     "{o:most} slowly\nмедленнее всех"
    ],
    [
     "well — хорошо",
     "{p:better}\nлучше",
     "{p:best}\nлучше всех"
    ],
    [
     "badly — плохо",
     "{p:worse}\nхуже",
     "{p:worst}\nхуже всех"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "He runs more fast than me.",
    "good": "He runs faster than me.",
    "why": "Короткое слово — только *-er*."
   },
   {
    "bad": "Please speak slowlier.",
    "good": "Please speak more slowly.",
    "why": "Слово на *-ly* — с *more*."
   },
   {
    "bad": "She sings more well.",
    "good": "She sings better.",
    "why": "*well* — особое слово: *better*."
   }
  ],
  "remember": "Сравниваем двоих — {b:-er} или {o:more} + *than* («чем»): Tom runs fast{b:er} *than* Sam.",
  "note": "early → earl*i*er, earl*i*est (y → i); late → later, latest (e уже есть).",
  "examples": [
   {
    "en": "Cheetahs run faster than lions.",
    "ru": "Гепарды бегают быстрее львов."
   },
   {
    "en": "My sister gets up earlier than me.",
    "ru": "Моя сестра встаёт раньше меня."
   },
   {
    "en": "Please speak more slowly.",
    "ru": "Пожалуйста, говорите медленнее."
   },
   {
    "en": "Ann sings better than her brother.",
    "ru": "Энн поёт лучше, чем её брат."
   },
   {
    "en": "Who works hardest in your class?",
    "ru": "Кто в вашем классе трудится усерднее всех?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери форму",
   "say": "Выбери правильную форму сравнения.",
   "hint": "Короткие слова (fast, hard, early, late, high, near) → *-er / -est*. Слова на *-ly* (slowly, carefully) → *more / most*. Особые: well → *better, best*; badly → *worse, worst*.",
   "items": [
    {
     "q": "A cheetah runs ___ than a horse.",
     "opts": [
      {
       "t": "faster",
       "ok": true,
       "why": "*fast* — короткое слово → *faster than*."
      },
      {
       "t": "more fast",
       "why": "С *more* сравнивают слова на -ly. fast — короткое → *faster*."
      },
      {
       "t": "fastest",
       "why": "*fastest* — «быстрее всех». Здесь сравниваем двоих (than) → *faster*."
      }
     ],
     "retry": {
      "q": "Birds fly ___ than butterflies.",
      "opts": [
       {
        "t": "higher",
        "ok": true,
        "why": "*high* — короткое слово → *higher than*."
       },
       {
        "t": "more high",
        "why": "С *more* сравнивают слова на -ly. high — короткое → *higher*."
       },
       {
        "t": "highest",
        "why": "*highest* — «выше всех». Здесь сравниваем двоих (than) → *higher*."
       }
      ]
     }
    },
    {
     "q": "Can you speak ___, please? I don't understand.",
     "opts": [
      {
       "t": "more slowly",
       "ok": true,
       "why": "*slowly* — слово на -ly → *more slowly*."
      },
      {
       "t": "slowlier",
       "why": "Такого слова нет. Слово на -ly — с *more*: *more slowly*."
      },
      {
       "t": "most slowly",
       "why": "*most slowly* — «медленнее всех». Просим говорить медленнее, чем сейчас → *more slowly*."
      }
     ],
     "retry": {
      "q": "Please drive ___! There are children here.",
      "opts": [
       {
        "t": "more carefully",
        "ok": true,
        "why": "*carefully* — слово на -ly → *more carefully*."
       },
       {
        "t": "carefullier",
        "why": "Такого слова нет. Слово на -ly — с *more*: *more carefully*."
       },
       {
        "t": "most carefully",
        "why": "*most carefully* — «осторожнее всех». Просим ехать осторожнее → *more carefully*."
       }
      ]
     }
    },
    {
     "q": "My dad cooks well, but my mum cooks ___ than him.",
     "opts": [
      {
       "t": "better",
       "ok": true,
       "why": "*well* — особое слово: well → *better*."
      },
      {
       "t": "weller",
       "why": "Такого слова нет. well → *better*."
      },
      {
       "t": "more well",
       "why": "*well* не сравнивают с more. Особое слово: *better*."
      }
     ],
     "retry": {
      "q": "I play the guitar badly, but my brother plays ___ than me!",
      "opts": [
       {
        "t": "worse",
        "ok": true,
        "why": "*badly* — особое слово: badly → *worse*."
       },
       {
        "t": "badlier",
        "why": "Такого слова нет. badly → *worse*."
       },
       {
        "t": "worst",
        "why": "*worst* — «хуже всех». Здесь сравниваем двоих (than) → *worse*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Как сравнить?",
   "say": "Разложи слова: как они сравниваются?",
   "hint": "Короткие слова (fast, hard, early, late, high, near) → *-er / -est*. Слова на *-ly* (slowly, carefully) → *more / most*. Особые: well → *better, best*; badly → *worse, worst*.",
   "items": [
    {
     "cols": [
      "*-er / -est*",
      "*more / most*",
      "особое слово"
     ],
     "why": "Короткие (fast, hard, early, late, high, near) → -er/-est; на -ly → more/most; well, badly → better/best, worse/worst.",
     "cards": [
      {
       "t": "fast",
       "c": 0,
       "why": "*faster, fastest*."
      },
      {
       "t": "hard",
       "c": 0,
       "why": "*harder, hardest*."
      },
      {
       "t": "early",
       "c": 0,
       "why": "*earlier, earliest* (y → i)."
      },
      {
       "t": "slowly",
       "c": 1,
       "why": "*more slowly, most slowly*."
      },
      {
       "t": "carefully",
       "c": 1,
       "why": "*more carefully, most carefully*."
      },
      {
       "t": "quietly",
       "c": 1,
       "why": "*more quietly, most quietly*."
      },
      {
       "t": "well",
       "c": 2,
       "why": "Особое: *better, best*."
      },
      {
       "t": "badly",
       "c": 2,
       "why": "Особое: *worse, worst*."
      }
     ],
     "retry": {
      "cols": [
       "*-er / -est*",
       "*more / most*",
       "особое слово"
      ],
      "why": "Короткие (fast, hard, early, late, high, near) → -er/-est; на -ly → more/most; well, badly → better/best, worse/worst.",
      "cards": [
       {
        "t": "late",
        "c": 0,
        "why": "*later, latest*."
       },
       {
        "t": "near",
        "c": 0,
        "why": "*nearer, nearest*."
       },
       {
        "t": "high",
        "c": 0,
        "why": "*higher, highest*."
       },
       {
        "t": "quickly",
        "c": 1,
        "why": "*more quickly, most quickly*."
       },
       {
        "t": "loudly",
        "c": 1,
        "why": "*more loudly, most loudly*."
       },
       {
        "t": "easily",
        "c": 1,
        "why": "*more easily, most easily*."
       },
       {
        "t": "well",
        "c": 2,
        "why": "Особое: *better, best*."
       },
       {
        "t": "badly",
        "c": 2,
        "why": "Особое: *worse, worst*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Слово и его сравнение",
   "say": "Соедини слово с его сравнительной формой.",
   "hint": "Короткие слова (fast, hard, early, late, high, near) → *-er / -est*. Слова на *-ly* (slowly, carefully) → *more / most*. Особые: well → *better, best*; badly → *worse, worst*.",
   "items": [
    {
     "pairs": [
      {
       "l": "fast",
       "r": "faster",
       "why": "Короткое слово → *-er*."
      },
      {
       "l": "early",
       "r": "earlier",
       "why": "y → i + er."
      },
      {
       "l": "slowly",
       "r": "more slowly",
       "why": "На -ly → *more*."
      },
      {
       "l": "well",
       "r": "better",
       "why": "Особое слово."
      },
      {
       "l": "badly",
       "r": "worse",
       "why": "Особое слово."
      },
      {
       "l": "late",
       "r": "later",
       "why": "e уже есть → + r."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "hard",
        "r": "harder",
        "why": "Короткое слово → *-er*."
       },
       {
        "l": "high",
        "r": "higher",
        "why": "Короткое слово → *-er*."
       },
       {
        "l": "quietly",
        "r": "more quietly",
        "why": "На -ly → *more*."
       },
       {
        "l": "well",
        "r": "better",
        "why": "Особое слово."
       },
       {
        "l": "badly",
        "r": "worse",
        "why": "Особое слово."
       },
       {
        "l": "near",
        "r": "nearer",
        "why": "Короткое слово → *-er*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши сравнение",
   "say": "Впиши форму слова в скобках.",
   "hint": "Короткие слова (fast, hard, early, late, high, near) → *-er / -est*. Слова на *-ly* (slowly, carefully) → *more / most*. Особые: well → *better, best*; badly → *worse, worst*.",
   "items": [
    {
     "q": "Sam gets up at seven. Kate gets up at half past six. Kate gets up ___ than Sam. (early)",
     "answers": [
      "earlier"
     ],
     "why": "*early* → y → i + er: *earlier*.",
     "wrong": [
      {
       "a": [
        "more early"
       ],
       "why": "*early* — короткое слово, с more не сравнивают: *earlier*."
      },
      {
       "a": [
        "earlyer"
       ],
       "why": "y меняем на i: *earlier*."
      },
      {
       "a": [
        "earliest"
       ],
       "why": "*earliest* — «раньше всех». Здесь двое (than) → *earlier*."
      }
     ],
     "other": "Добавь -er, не забудь: y → i.",
     "retry": {
      "q": "Tom goes to bed at nine. His sister goes to bed at ten. His sister goes to bed ___ than Tom. (late)",
      "answers": [
       "later"
      ],
      "why": "*late* → e уже есть, + r: *later*.",
      "wrong": [
       {
        "a": [
         "more late"
        ],
        "why": "*late* — короткое слово, с more не сравнивают: *later*."
       },
       {
        "a": [
         "lateer"
        ],
        "why": "e уже есть — добавляем только r: *later*."
       },
       {
        "a": [
         "latest"
        ],
        "why": "*latest* — «позже всех». Здесь двое (than) → *later*."
       }
      ],
      "other": "Добавь -r: e уже есть."
     }
    },
    {
     "q": "Ann speaks English very well. She speaks it ___ than me. (well)",
     "answers": [
      "better"
     ],
     "why": "*well* — особое слово: *better*.",
     "wrong": [
      {
       "a": [
        "weller"
       ],
       "why": "Такого слова нет: well → *better*."
      },
      {
       "a": [
        "more well"
       ],
       "why": "*well* не сравнивают с more: *better*."
      },
      {
       "a": [
        "best"
       ],
       "why": "*best* — «лучше всех». Здесь двое (than) → *better*."
      }
     ],
     "other": "well — особое слово.",
     "retry": {
      "q": "My friend draws well, but my sister draws ___ than her. (well)",
      "answers": [
       "better"
      ],
      "why": "*well* — особое слово: *better*.",
      "wrong": [
       {
        "a": [
         "weller"
        ],
        "why": "Такого слова нет: well → *better*."
       },
       {
        "a": [
         "more well"
        ],
        "why": "*well* не сравнивают с more: *better*."
       },
       {
        "a": [
         "best"
        ],
        "why": "*best* — «лучше всех». Здесь двое (than) → *better*."
       }
      ],
      "other": "well — особое слово."
     }
    },
    {
     "q": "A tortoise walks slowly, but a snail moves even ___. (slowly)",
     "answers": [
      "more slowly"
     ],
     "why": "*slowly* — на -ly → *more slowly*.",
     "wrong": [
      {
       "a": [
        "slowlier"
       ],
       "why": "Такого слова нет. На -ly — с *more*: *more slowly*."
      },
      {
       "a": [
        "slower"
       ],
       "why": "Здесь дано *slowly* — на -ly, значит *more slowly*."
      },
      {
       "a": [
        "most slowly"
       ],
       "why": "*most* — «медленнее всех». Сравниваем двоих → *more slowly*."
      }
     ],
     "other": "Слово на -ly — нужно два слова.",
     "retry": {
      "q": "Kate speaks quietly, but her sister speaks even ___. (quietly)",
      "answers": [
       "more quietly"
      ],
      "why": "*quietly* — на -ly → *more quietly*.",
      "wrong": [
       {
        "a": [
         "quietlier"
        ],
        "why": "Такого слова нет. На -ly — с *more*: *more quietly*."
       },
       {
        "a": [
         "quieter"
        ],
        "why": "Здесь дано *quietly* — на -ly, значит *more quietly*."
       },
       {
        "a": [
         "most quietly"
        ],
        "why": "*most* — «тише всех». Сравниваем двоих → *more quietly*."
       }
      ],
      "other": "Слово на -ly — нужно два слова."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "День спорта",
   "hint": "Короткие слова (fast, hard, early, late, high, near) → *-er / -est*. Слова на *-ly* (slowly, carefully) → *more / most*. Особые: well → *better, best*; badly → *worse, worst*.",
   "items": [
    {
     "names": [
      "Jack",
      "Emma"
     ],
     "scene": "Джек и Эмма говорят о Дне спорта в школе.",
     "lines": [
      {
       "who": 0,
       "t": "Emma, who runs ___ in your class?",
       "opts": [
        {
         "t": "fastest",
         "ok": true,
         "why": "«Быстрее всех» → *fastest* (можно и the fastest)."
        },
        {
         "t": "more fast",
         "why": "fast — короткое слово, с more не сравнивают."
        },
        {
         "t": "most fast",
         "why": "fast — короткое слово: «быстрее всех» → *fastest*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Ben does. But I jump ___ than him!",
       "opts": [
        {
         "t": "higher",
         "ok": true,
         "why": "*high* — короткое → *higher than*."
        },
        {
         "t": "more high",
         "why": "high — короткое слово: *higher*."
        },
        {
         "t": "highest",
         "why": "Здесь двое (than him) → *higher*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! I'm not good at sport. I swim ___ than all my friends.",
       "opts": [
        {
         "t": "worse",
         "ok": true,
         "why": "*badly* — особое: «хуже» → *worse than*."
        },
        {
         "t": "badlier",
         "why": "Такого слова нет: badly → *worse*."
        },
        {
         "t": "worst",
         "why": "После worst не ставят than. «Хуже, чем» → *worse than*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Don't worry! Just train ___ and you can win next year!",
       "opts": [
        {
         "t": "harder",
         "ok": true,
         "why": "*hard* — короткое → *harder* («усерднее»)."
        },
        {
         "t": "more hard",
         "why": "hard — короткое слово: *harder*."
        },
        {
         "t": "hardest",
         "why": "Советуем тренироваться усерднее, чем сейчас → *harder*."
        }
       ]
      }
     ],
     "why": "fastest, higher, worse, harder.",
     "retry": {
      "names": [
       "Tom",
       "Kate"
      ],
      "scene": "Том и Кейт говорят о школе.",
      "lines": [
       {
        "who": 0,
        "t": "Kate, who speaks English ___ in your class?",
        "opts": [
         {
          "t": "best",
          "ok": true,
          "why": "«Лучше всех» → *best* (можно и the best)."
         },
         {
          "t": "most well",
          "why": "*well* — особое слово: лучше всех → *best*."
         },
         {
          "t": "better",
          "why": "*better* — «лучше» (из двоих). «Лучше всех» — *best*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Anna does. But I write ___ than her.",
        "opts": [
         {
          "t": "more carefully",
          "ok": true,
          "why": "*carefully* — на -ly → *more carefully*."
         },
         {
          "t": "carefullier",
          "why": "Такого слова нет: *more carefully*."
         },
         {
          "t": "most carefully",
          "why": "Здесь двое (than her) → *more carefully*."
         }
        ]
       },
       {
        "who": 0,
        "t": "I get up ___ than everyone in my family — at six!",
        "opts": [
         {
          "t": "earlier",
          "ok": true,
          "why": "*early* → y → i: *earlier*."
         },
         {
          "t": "more early",
          "why": "early — короткое слово: *earlier*."
         },
         {
          "t": "earlyer",
          "why": "y меняем на i: *earlier*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Wow! I get up ___ — at eight!",
        "opts": [
         {
          "t": "later",
          "ok": true,
          "why": "*late* → + r: *later*."
         },
         {
          "t": "more late",
          "why": "late — короткое слово: *later*."
         },
         {
          "t": "latest",
          "why": "*latest* — «позже всех». Кейт сравнивает себя с Томом → *later*."
         }
        ]
       }
      ],
      "why": "best, more carefully, earlier, later."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди сравнения",
   "hint": "Ищи слова с *-er*, пары *more + …ly* и особые слова *better, worse*.",
   "items": [
    {
     "task": "Нажми на все слова, которые сравнивают, *как* делают (faster, better…). У *more slowly* нажми оба слова.",
     "text": "My grandpa is 80, but he walks faster than me! He gets up earlier than everyone in our family. He speaks more slowly than my dad, but he sings better than all of us.",
     "ok": [
      7,
      13,
      21,
      22,
      29
     ],
     "notes": {
      "8": "*than* — «чем». Отмечай само сравнение: *faster*.",
      "3": "*80* — это возраст, а не сравнение."
     },
     "why": "faster, earlier, more slowly, better — сравнения.",
     "retry": {
      "task": "Нажми на все слова, которые сравнивают, *как* делают (faster, better…). У *more slowly* нажми оба слова.",
      "text": "My cousin Lucy is only nine, but she swims faster than her big brother. She works harder at school too. She speaks English better than me, but she writes more slowly.",
      "ok": [
       9,
       16,
       23,
       29,
       30
      ],
      "notes": {
       "10": "*than* — «чем». Отмечай само сравнение: *faster*.",
       "12": "*big* — «большой» (какой брат), это не сравнение."
      },
      "why": "faster, harder, better, more slowly — сравнения."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "say": "Нажми на слово с ошибкой и выбери правильное.",
   "hint": "Короткие слова (fast, hard, early, late, high, near) → *-er / -est*. Слова на *-ly* (slowly, carefully) → *more / most*. Особые: well → *better, best*; badly → *worse, worst*.",
   "items": [
    {
     "s": "My dad drives more slow than my mum.",
     "bad": 4,
     "fix": [
      "slowly"
     ],
     "opts": [
      "slowly",
      "slower",
      "slowlier"
     ],
     "why": "С *more* — слово на -ly: *more slowly*.",
     "wrong": [
      {
       "a": [
        "slower"
       ],
       "why": "*more slower* — так нельзя, два сравнения сразу. Нужно *more slowly*."
      },
      {
       "a": [
        "slowlier"
       ],
       "why": "Такого слова нет. Нужно *more slowly*."
      }
     ],
     "pick": {
      "3": "*more* — верно: «как водит» — slowly, с ним more. Ошибка в следующем слове."
     },
     "retry": {
      "s": "Please talk more quiet in the library.",
      "bad": 3,
      "fix": [
       "quietly"
      ],
      "opts": [
       "quietly",
       "quieter",
       "quietlier"
      ],
      "why": "С *more* — слово на -ly: *more quietly*.",
      "wrong": [
       {
        "a": [
         "quieter"
        ],
        "why": "*more quieter* — так нельзя, два сравнения сразу. Нужно *more quietly*."
       },
       {
        "a": [
         "quietlier"
        ],
        "why": "Такого слова нет. Нужно *more quietly*."
       }
      ],
      "pick": {
       "2": "*more* — верно: «как говорить» — quietly, с ним more. Ошибка в следующем слове."
      }
     }
    },
    {
     "s": "I swim worst than my sister.",
     "bad": 2,
     "fix": [
      "worse"
     ],
     "opts": [
      "worse",
      "badder",
      "worser"
     ],
     "why": "Сравниваем двоих (than) → *worse*.",
     "wrong": [
      {
       "a": [
        "badder"
       ],
       "why": "Такого слова нет. badly → *worse*."
      },
      {
       "a": [
        "worser"
       ],
       "why": "Такого слова нет. Правильно *worse*."
      }
     ],
     "pick": {
      "3": "*than* — верно: «чем». Ошибка в слове перед ним."
     },
     "retry": {
      "s": "She sings best than me.",
      "bad": 2,
      "fix": [
       "better"
      ],
      "opts": [
       "better",
       "gooder",
       "weller"
      ],
      "why": "Сравниваем двоих (than) → *better*.",
      "wrong": [
       {
        "a": [
         "gooder"
        ],
        "why": "Такого слова нет. well → *better*."
       },
       {
        "a": [
         "weller"
        ],
        "why": "Такого слова нет. well → *better*."
       }
      ],
      "pick": {
       "3": "*than* — верно: «чем». Ошибка в слове перед ним."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Короткие слова (fast, hard, early, late, high, near) → *-er / -est*. Слова на *-ly* (slowly, carefully) → *more / most*. Особые: well → *better, best*; badly → *worse, worst*.",
   "items": [
    {
     "q": "Правильно ли составлено сравнение?",
     "rows": [
      {
       "s": "Sam runs faster than Tom.",
       "ok": true,
       "why": "Верно: fast → *faster*.",
       "brief": "faster."
      },
      {
       "s": "Kate speaks more quietly than her sister.",
       "ok": true,
       "why": "Верно: quietly → *more quietly*.",
       "brief": "more quietly."
      },
      {
       "s": "Dad gets up more early than Mum.",
       "ok": false,
       "why": "early — короткое: *Dad gets up earlier than Mum.*",
       "brief": "earlier."
      },
      {
       "s": "My cat jumps higher than my dog.",
       "ok": true,
       "why": "Верно: high → *higher*.",
       "brief": "higher."
      },
      {
       "s": "I write more well than my friend.",
       "ok": false,
       "why": "well — особое: *I write better than my friend.*",
       "brief": "better."
      },
      {
       "s": "Ben plays football badlier than Jack.",
       "ok": false,
       "why": "badly — особое: *Ben plays football worse than Jack.*",
       "brief": "worse."
      }
     ],
     "why": "Короткие → -er; на -ly → more; well → better, badly → worse.",
     "retry": {
      "q": "Правильно ли составлено сравнение?",
      "rows": [
       {
        "s": "Kate runs faster than her brother.",
        "ok": true,
        "why": "Верно: fast → *faster*.",
        "brief": "faster."
       },
       {
        "s": "Dad drives more carefully than Mum.",
        "ok": true,
        "why": "Верно: carefully → *more carefully*.",
        "brief": "more carefully."
       },
       {
        "s": "I get up more early than my sister.",
        "ok": false,
        "why": "early — короткое: *I get up earlier than my sister.*",
        "brief": "earlier."
       },
       {
        "s": "Birds fly higher than bees.",
        "ok": true,
        "why": "Верно: high → *higher*.",
        "brief": "higher."
       },
       {
        "s": "Tom draws more well than me.",
        "ok": false,
        "why": "well — особое: *Tom draws better than me.*",
        "brief": "better."
       },
       {
        "s": "Ann reads slowlier than Kate.",
        "ok": false,
        "why": "slowly — на -ly: *Ann reads more slowly than Kate.*",
        "brief": "more slowly."
       }
      ],
      "why": "Короткие → -er; на -ly → more; well → better, badly → worse."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Сравни двоих",
   "say": "Напиши целое предложение со словом *than*.",
   "hint": "Короткие слова (fast, hard, early, late, high, near) → *-er / -est*. Слова на *-ly* (slowly, carefully) → *more / most*. Особые: well → *better, best*; badly → *worse, worst*.",
   "items": [
    {
     "src": "Tom runs fast. Jack runs very fast.",
     "task": "Сравни Джека с Томом: Jack runs …",
     "answers": [
      "Jack runs faster than Tom.",
      "Jack runs faster than Tom does."
     ],
     "why": "fast → *faster than*.",
     "wrong": [
      {
       "a": [
        "Jack runs more fast than Tom."
       ],
       "why": "fast — короткое: *faster*."
      },
      {
       "a": [
        "Jack runs fastest than Tom."
       ],
       "why": "Сравниваем двоих → *faster than*."
      },
      {
       "a": [
        "Jack runs faster then Tom."
       ],
       "why": "«Чем» — *than* (через a). then — «потом»."
      }
     ],
     "other": "Jack runs + faster + than Tom.",
     "retry": {
      "src": "Lucy works hard. Emma works very hard.",
      "task": "Сравни Эмму с Люси: Emma works …",
      "answers": [
       "Emma works harder than Lucy.",
       "Emma works harder than Lucy does."
      ],
      "why": "hard → *harder than*.",
      "wrong": [
       {
        "a": [
         "Emma works more hard than Lucy."
        ],
        "why": "hard — короткое: *harder*."
       },
       {
        "a": [
         "Emma works hardest than Lucy."
        ],
        "why": "Сравниваем двоих → *harder than*."
       },
       {
        "a": [
         "Emma works harder then Lucy."
        ],
        "why": "«Чем» — *than* (через a). then — «потом»."
       }
      ],
      "other": "Emma works + harder + than Lucy."
     }
    },
    {
     "src": "Ann sings well. Kate sings very well.",
     "task": "Сравни Кейт с Энн: Kate sings …",
     "answers": [
      "Kate sings better than Ann.",
      "Kate sings better than Ann does."
     ],
     "why": "well → *better than*.",
     "wrong": [
      {
       "a": [
        "Kate sings more well than Ann."
       ],
       "why": "well — особое: *better*."
      },
      {
       "a": [
        "Kate sings weller than Ann."
       ],
       "why": "Такого слова нет: *better*."
      },
      {
       "a": [
        "Kate sings best than Ann."
       ],
       "why": "Сравниваем двоих → *better than*."
      }
     ],
     "other": "Kate sings + better + than Ann.",
     "retry": {
      "src": "Tom plays chess badly. Jack plays chess very badly.",
      "task": "Сравни Джека с Томом: Jack plays chess …",
      "answers": [
       "Jack plays chess worse than Tom.",
       "Jack plays chess worse than Tom does."
      ],
      "why": "badly → *worse than*.",
      "wrong": [
       {
        "a": [
         "Jack plays chess more badly than Tom."
        ],
        "why": "badly — особое слово: *worse*."
       },
       {
        "a": [
         "Jack plays chess badlier than Tom."
        ],
        "why": "Такого слова нет: *worse*."
       },
       {
        "a": [
         "Jack plays chess worst than Tom."
        ],
        "why": "Сравниваем двоих → *worse than*."
       }
      ],
      "other": "Jack plays chess + worse + than Tom."
     }
    },
    {
     "src": "My dad speaks slowly. My grandpa speaks very slowly.",
     "task": "Сравни дедушку с папой: My grandpa speaks …",
     "answers": [
      "My grandpa speaks more slowly than my dad.",
      "My grandpa speaks more slowly than my dad does."
     ],
     "why": "slowly → *more slowly than*.",
     "wrong": [
      {
       "a": [
        "My grandpa speaks slowlier than my dad."
       ],
       "why": "Такого слова нет. На -ly — *more slowly*."
      },
      {
       "a": [
        "My grandpa speaks most slowly than my dad."
       ],
       "why": "Сравниваем двоих → *more slowly than*."
      },
      {
       "a": [
        "My grandpa speaks more slow than my dad."
       ],
       "why": "Нужно слово на -ly: *more slowly*."
      }
     ],
     "other": "My grandpa speaks + more slowly + than my dad.",
     "retry": {
      "src": "Mum speaks quietly. Grandma speaks very quietly.",
      "task": "Сравни бабушку с мамой: Grandma speaks …",
      "answers": [
       "Grandma speaks more quietly than Mum.",
       "Grandma speaks more quietly than Mum does."
      ],
      "why": "quietly → *more quietly than*.",
      "wrong": [
       {
        "a": [
         "Grandma speaks quietlier than Mum."
        ],
        "why": "Такого слова нет. На -ly — *more quietly*."
       },
       {
        "a": [
         "Grandma speaks most quietly than Mum."
        ],
        "why": "Сравниваем двоих → *more quietly than*."
       },
       {
        "a": [
         "Grandma speaks more quiet than Mum."
        ],
        "why": "Нужно слово на -ly: *more quietly*."
       }
      ],
      "other": "Grandma speaks + more quietly + than Mum."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Сначала кто и что делает, потом сравнение, потом *than* + с кем сравниваем.",
   "items": [
    {
     "ru": "Мой брат встаёт раньше меня.",
     "words": [
      "my",
      "brother",
      "gets",
      "up",
      "earlier",
      "than",
      "me"
     ],
     "extra": [
      "more"
     ],
     "answer": "My brother gets up earlier than me.",
     "why": "early → *earlier than*.",
     "wrong": [
      {
       "a": "my brother gets earlier up than me",
       "why": "*gets up* не разделяем: gets up earlier."
      }
     ],
     "extraWhy": {
      "more": "early — короткое слово: *earlier*, more не нужен."
     },
     "other": "Порядок: My brother + gets up + earlier + than me.",
     "retry": {
      "ru": "Моя сестра рисует лучше меня.",
      "words": [
       "my",
       "sister",
       "draws",
       "better",
       "than",
       "me"
      ],
      "extra": [
       "more"
      ],
      "answer": "My sister draws better than me.",
      "why": "well → *better than*.",
      "extraWhy": {
       "more": "better — уже сравнение, more не нужен."
      },
      "other": "Порядок: My sister + draws + better + than me."
     }
    },
    {
     "ru": "Пожалуйста, говорите медленнее.",
     "words": [
      "please",
      "speak",
      "more",
      "slowly"
     ],
     "extra": [
      "slower"
     ],
     "answer": "Please speak more slowly.",
     "alt": [
      "Speak more slowly please."
     ],
     "why": "slowly → *more slowly*.",
     "wrong": [
      {
       "a": "please speak slowly more",
       "why": "*more* стоит перед slowly: more slowly."
      }
     ],
     "extraWhy": {
      "slower": "Здесь нужно *more slowly* — от slowly."
     },
     "other": "Порядок: Please + speak + more slowly.",
     "retry": {
      "ru": "Пожалуйста, водите машину осторожнее.",
      "words": [
       "please",
       "drive",
       "more",
       "carefully"
      ],
      "extra": [
       "carefuller"
      ],
      "answer": "Please drive more carefully.",
      "alt": [
       "Drive more carefully please."
      ],
      "why": "carefully → *more carefully*.",
      "wrong": [
       {
        "a": "please drive carefully more",
        "why": "*more* стоит перед carefully: more carefully."
       }
      ],
      "extraWhy": {
       "carefuller": "Такого слова нет: *more carefully*."
      },
      "other": "Порядок: Please + drive + more carefully."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Короткие слова (fast, hard, early, late, high, near) → *-er / -est*. Слова на *-ly* (slowly, carefully) → *more / most*. Особые: well → *better, best*; badly → *worse, worst*.",
   "items": [
    {
     "q": "Три слова сравниваются с помощью *-er*. Какое лишнее?",
     "cards": [
      {
       "t": "fast → faster",
       "why": "Короткое слово: + er. Подходит."
      },
      {
       "t": "hard → harder",
       "why": "Короткое слово: + er. Подходит."
      },
      {
       "t": "high → higher",
       "why": "Короткое слово: + er. Подходит."
      },
      {
       "t": "well → better",
       "ok": true,
       "why": "Особое слово — без -er. Это лишнее."
      }
     ],
     "why": "faster, harder, higher — с -er; better — особое слово.",
     "retry": {
      "q": "Три слова сравниваются с помощью *more*. Какое лишнее?",
      "cards": [
       {
        "t": "slowly → more slowly",
        "why": "Слово на -ly: more. Подходит."
       },
       {
        "t": "carefully → more carefully",
        "why": "Слово на -ly: more. Подходит."
       },
       {
        "t": "early → earlier",
        "ok": true,
        "why": "Короткое слово: y → i + er, без more. Это лишнее."
       },
       {
        "t": "quietly → more quietly",
        "why": "Слово на -ly: more. Подходит."
       }
      ],
      "why": "more slowly, more carefully, more quietly — с more; earlier — с -er."
     }
    }
   ]
  }
 ]
};
