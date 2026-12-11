/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-conditionals-type-2",
 "grade": 10,
 "group": "10+",
 "module": "Module 6 · Food & Health",
 "topic": "Conditionals (Type 2)",
 "title": "Conditionals Type 2: If I had a million, I would…",
 "video": "10+/10+/Health+Conditionals 2,3/Health+Conditionals 2, 3 27.11.mp4",
 "memo": {
  "rule": "*Если бы…* — 2-й тип условных предложений. Представляем то, чего *сейчас нет* или что *вряд ли* случится. Глагол в прошедшем времени, а речь — о настоящем или будущем.",
  "table": {
   "head": [
    "Часть",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "*if* — условие\n«если бы»",
     "{b:Past Simple}\n(V2 / didn't + V)",
     "If I {b:had} more free time,\nЕсли бы у меня было больше свободного времени,"
    ],
    [
     "результат\n«…бы»",
     "{p:would} + V",
     "I {p:would go} to the gym.\nя бы ходил в спортзал."
    ],
    [
     "«мог бы»",
     "{p:could} + V",
     "I {p:could cook} healthy meals.\nя мог бы готовить полезную еду."
    ],
    [
     "«возможно,\n…бы»",
     "{p:might} + V",
     "I {p:might take up} yoga.\nя, возможно, занялся бы йогой."
    ]
   ]
  },
  "tables": [
   {
    "title": "1-й или 2-й тип?",
    "head": [
     "",
     "Пример",
     "Смысл"
    ],
    "rows": [
     [
      "1-й тип",
      "If I {g:have} time, I {g:will} help you.\nЕсли у меня будет время, я помогу.",
      "реально, вполне может быть"
     ],
     [
      "2-й тип",
      "If I {b:had} time, I {p:would} help you.\nЕсли бы у меня было время, я бы помог.",
      "воображаем: времени *нет*"
     ]
    ]
   },
   {
    "title": "На самом деле — всё наоборот",
    "head": [
     "Если бы…",
     "Факт"
    ],
    "rows": [
     [
      "If I {g:didn't eat} so many sweets,\nЕсли бы я не ел столько сладкого,",
      "I {r:eat} a lot of sweets.\nЯ ем много сладкого."
     ],
     [
      "I {g:wouldn't have} toothache.\nу меня не болели бы зубы.",
      "I {r:have} toothache.\nУ меня болят зубы."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "If I would have more money, I would buy a bike.",
    "good": "If I had more money, I would buy a bike.",
    "why": "В части с *if* would не бывает."
   },
   {
    "bad": "If I had a dog, I will walk it every day.",
    "good": "If I had a dog, I would walk it every day.",
    "why": "2-й тип — *would*, не will."
   },
   {
    "bad": "If he ate less, he would lost weight.",
    "good": "If he ate less, he would lose weight.",
    "why": "После *would / could / might* — начальная форма глагола."
   }
  ],
  "remember": "В части с *if* — {b:Past Simple}, в другой части — {p:would / could / might} + глагол. Время прошедшее, а речь — о *сейчас* или о *будущем*.",
  "note": "*would* часто сокращают: I'd, you'd, he'd. *wouldn't* = would not. Если часть с if стоит первой, после неё ставят запятую.",
  "examples": [
   {
    "en": "If I had a million pounds, I would open a healthy café.",
    "ru": "Если бы у меня был миллион фунтов, я бы открыл кафе здоровой еды."
   },
   {
    "en": "If Jack didn't eat so much fast food, he would be healthier.",
    "ru": "Если бы Джек не ел столько фастфуда, он был бы здоровее."
   },
   {
    "en": "If we lived by the sea, we could go swimming every day.",
    "ru": "Если бы мы жили у моря, мы могли бы плавать каждый день."
   },
   {
    "en": "If you went to bed earlier, you might feel less tired.",
    "ru": "Если бы ты ложился раньше, ты, возможно, меньше уставал бы."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "В части с *if* — Past Simple (had, lived, didn't eat). В другой части — *would / could / might* + глагол.",
   "items": [
    {
     "q": "If I ___ a lot of money, I would open a healthy café.",
     "opts": [
      {
       "t": "had",
       "ok": true,
       "why": "Это мечта — 2-й тип. В части с if — Past Simple: *had*."
      },
      {
       "t": "have",
       "why": "*have* — настоящее, так строят 1-й тип. Но во второй части *would* — это 2-й тип: *had*."
      },
      {
       "t": "would have",
       "why": "*would* в часть с if не ставят. Там нужен Past Simple: *had*."
      }
     ],
     "retry": {
      "q": "If we ___ closer to the sea, we would eat more fresh fish.",
      "opts": [
       {
        "t": "lived",
        "ok": true,
        "why": "Воображаем — 2-й тип. В части с if — Past Simple: *lived*."
       },
       {
        "t": "live",
        "why": "*live* — настоящее, так строят 1-й тип. Во второй части *would* — это 2-й тип: *lived*."
       },
       {
        "t": "would live",
        "why": "*would* в часть с if не ставят. Там нужен Past Simple: *lived*."
       }
      ]
     }
    },
    {
     "q": "If Jack didn't eat so much fast food, he ___ healthier.",
     "opts": [
      {
       "t": "would be",
       "ok": true,
       "why": "Результат во 2-м типе — *would* + глагол: *would be*."
      },
      {
       "t": "will be",
       "why": "*will* — 1-й тип, реальное будущее. Здесь «если бы…», значит *would be*."
      },
      {
       "t": "was",
       "why": "*was* — Past Simple. Во второй части нужно *would* + глагол: *would be*."
      }
     ],
     "retry": {
      "q": "If you went to bed earlier, you ___ so tired in the mornings.",
      "opts": [
       {
        "t": "wouldn't feel",
        "ok": true,
        "why": "Результат во 2-м типе — *would (not)* + глагол: *wouldn't feel*."
       },
       {
        "t": "won't feel",
        "why": "*won't* — 1-й тип, реальное будущее. Здесь «если бы…», значит *wouldn't feel*."
       },
       {
        "t": "didn't feel",
        "why": "*didn't feel* — Past Simple. Во второй части нужно *would (not)* + глагол: *wouldn't feel*."
       }
      ]
     }
    },
    {
     "q": "If I knew how to cook, I ___ make dinner for my family every Sunday.",
     "opts": [
      {
       "t": "could",
       "ok": true,
       "why": "«*мог бы*» — *could* + глагол."
      },
      {
       "t": "can",
       "why": "*can* — «могу» (реально). Здесь «мог бы» — *could*."
      },
      {
       "t": "could to",
       "why": "После *could* — глагол без to: *could make*."
      }
     ],
     "retry": {
      "q": "If Sarah had a bike, she ___ cycle to school.",
      "opts": [
       {
        "t": "could",
        "ok": true,
        "why": "«*могла бы*» — *could* + глагол."
       },
       {
        "t": "can",
        "why": "*can* — «может» (реально). Здесь «могла бы» — *could*."
       },
       {
        "t": "could to",
        "why": "После *could* — глагол без to: *could cycle*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини начало и конец",
   "hint": "Обе части — воображаемые: в начале Past Simple, в конце *would / could / might* + глагол. Подбери логичный конец.",
   "items": [
    {
     "pairs": [
      {
       "l": "If I had a garden,",
       "r": "I would grow my own vegetables.",
       "why": "Был бы сад — выращивал бы овощи."
      },
      {
       "l": "If my brother didn't play video games all night,",
       "r": "he wouldn't be so tired at school.",
       "why": "Не играл бы ночами — не уставал бы в школе."
      },
      {
       "l": "If we lived near a beach,",
       "r": "we could go swimming every day.",
       "why": "Жили бы у пляжа — могли бы плавать каждый день."
      },
      {
       "l": "If Kate ate more fruit,",
       "r": "she might not catch colds so often.",
       "why": "Ела бы больше фруктов — возможно, реже простужалась бы."
      },
      {
       "l": "If I won a cooking competition,",
       "r": "I would open my own restaurant.",
       "why": "Выиграл бы кулинарный конкурс — открыл бы свой ресторан."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "If I had a dog,",
        "r": "I would take it for a walk every morning.",
        "why": "Была бы собака — гулял бы с ней каждое утро."
       },
       {
        "l": "If Tom didn't drink so much cola,",
        "r": "his teeth would be healthier.",
        "why": "Не пил бы столько колы — зубы были бы здоровее."
       },
       {
        "l": "If we had a bigger kitchen,",
        "r": "we could cook together.",
        "why": "Была бы кухня побольше — могли бы готовить вместе."
       },
       {
        "l": "If you slept more,",
        "r": "you might feel less stressed.",
        "why": "Спал бы больше — возможно, меньше нервничал бы."
       },
       {
        "l": "If I spoke Italian,",
        "r": "I could read these old Italian recipes.",
        "why": "Знал бы итальянский — мог бы читать старые итальянские рецепты."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "hint": "Впиши глагол в нужной форме. Сокращения (didn't, wouldn't) тоже засчитаем.",
   "items": [
    {
     "q": "If I ___ (have) more free time, I would join a sports club.",
     "answers": [
      "had"
     ],
     "why": "Часть с if во 2-м типе — Past Simple: *had*.",
     "wrong": [
      {
       "a": [
        "have",
        "has"
       ],
       "why": "Это настоящее — так строят 1-й тип. Во второй части *would*, значит нужен Past Simple: *had*."
      },
      {
       "a": [
        "would have"
       ],
       "why": "*would* в часть с if не ставят. Там нужен Past Simple: *had*."
      }
     ],
     "other": "В части с if — Past Simple: have → had.",
     "retry": {
      "q": "If Mum ___ (not / work) so late, she would cook dinner every evening.",
      "answers": [
       "didn't work",
       "did not work"
      ],
      "why": "Часть с if во 2-м типе — Past Simple, отрицание: *didn't work*.",
      "wrong": [
       {
        "a": [
         "doesn't work",
         "does not work",
         "don't work"
        ],
        "why": "Это настоящее — так строят 1-й тип. Во второй части *would*, значит нужен Past Simple: *didn't work*."
       },
       {
        "a": [
         "wouldn't work",
         "would not work"
        ],
        "why": "*would* в часть с if не ставят. Там нужен Past Simple: *didn't work*."
       },
       {
        "a": [
         "not worked",
         "didn't worked"
        ],
        "why": "Отрицание в Past Simple — *didn't* + глагол без -ed: *didn't work*."
       }
      ],
      "other": "В части с if — Past Simple: didn't + глагол."
     }
    },
    {
     "q": "If you ate more vegetables, you ___ (feel) better.",
     "answers": [
      "would feel",
      "could feel",
      "might feel"
     ],
     "why": "Результат во 2-м типе — *would* + глагол: *would feel*.",
     "wrong": [
      {
       "a": [
        "will feel"
       ],
       "why": "*will* — 1-й тип, реальное будущее. Здесь «если бы…»: *would feel*."
      },
      {
       "a": [
        "felt"
       ],
       "why": "*felt* — Past Simple. Во второй части нужно *would* + глагол: *would feel*."
      },
      {
       "a": [
        "would felt",
        "would feeling"
       ],
       "why": "После *would* — начальная форма: *would feel*."
      }
     ],
     "other": "Во второй части — would + глагол.",
     "retry": {
      "q": "If Ben did more exercise, he ___ (not / get) tired so quickly.",
      "answers": [
       "wouldn't get",
       "would not get",
       "might not get"
      ],
      "why": "Результат во 2-м типе — *would not* + глагол: *wouldn't get*.",
      "wrong": [
       {
        "a": [
         "won't get",
         "will not get"
        ],
        "why": "*won't* — 1-й тип, реальное будущее. Здесь «если бы…»: *wouldn't get*."
       },
       {
        "a": [
         "didn't get",
         "did not get"
        ],
        "why": "*didn't get* — Past Simple. Во второй части нужно *would (not)* + глагол: *wouldn't get*."
       },
       {
        "a": [
         "wouldn't got",
         "would not got"
        ],
        "why": "После *would* — начальная форма: *wouldn't get*."
       }
      ],
      "other": "Во второй части — would not + глагол."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Как на самом деле?",
   "hint": "2-й тип описывает то, чего *нет*. «Если бы было» значит «на самом деле нет», «если бы не было» — «на самом деле есть».",
   "items": [
    {
     "q": "*Anna:* «If I had more time, I would go jogging every morning. If my parents didn't work late, we would have dinner together.» Верно ли это?",
     "rows": [
      {
       "s": "Anna has a lot of free time.",
       "ok": false,
       "why": "If I *had* more time — «если бы у меня было больше времени». На самом деле времени у Анны *мало*.",
       "brief": "«Если бы было больше времени» — значит, его мало."
      },
      {
       "s": "Anna goes jogging every morning.",
       "ok": false,
       "why": "I *would go* jogging — «я бы бегала». На самом деле она *не бегает*.",
       "brief": "«Бегала бы» — значит, не бегает."
      },
      {
       "s": "Anna's parents work late.",
       "ok": true,
       "why": "if my parents *didn't work* late — «если бы не работали допоздна». Значит, они *работают* допоздна.",
       "brief": "«Если бы не работали допоздна» — значит, работают."
      },
      {
       "s": "Anna's family doesn't usually have dinner together.",
       "ok": true,
       "why": "we *would have* dinner together — «ужинали бы вместе». Значит, сейчас они *не ужинают* вместе.",
       "brief": "«Ужинали бы» — значит, не ужинают."
      },
      {
       "s": "Anna is talking about the past.",
       "ok": false,
       "why": "Глаголы в прошедшем времени, но Анна говорит о *своей жизни сейчас* — так во 2-м типе всегда.",
       "brief": "Речь о настоящем, хотя глагол в прошедшем."
      }
     ],
     "why": "Во 2-м типе всё наоборот: «было бы» — значит, нет; «не было бы» — значит, есть. И речь о настоящем, а не о прошлом.",
     "retry": {
      "q": "*Max:* «If I lived in the country, I would grow my own fruit. If my school didn't start so early, I could sleep longer.» Верно ли это?",
      "rows": [
       {
        "s": "Max lives in the country.",
        "ok": false,
        "why": "If I *lived* in the country — «если бы я жил за городом». Значит, он живёт *в городе*.",
        "brief": "«Если бы жил за городом» — значит, не живёт."
       },
       {
        "s": "Max grows his own fruit.",
        "ok": false,
        "why": "I *would grow* my own fruit — «выращивал бы». Значит, *не выращивает*.",
        "brief": "«Выращивал бы» — значит, не выращивает."
       },
       {
        "s": "Max's school starts early.",
        "ok": true,
        "why": "if my school *didn't start* so early — «если бы не начиналась так рано». Значит, начинается *рано*.",
        "brief": "«Если бы не начиналась рано» — значит, рано."
       },
       {
        "s": "Max can sleep long in the mornings.",
        "ok": false,
        "why": "I *could sleep* longer — «мог бы спать дольше». Значит, сейчас *не может*.",
        "brief": "«Мог бы спать дольше» — значит, не может."
       },
       {
        "s": "Max is talking about his life now.",
        "ok": true,
        "why": "Глаголы в прошедшем, но речь о *настоящем* — так во 2-м типе всегда.",
        "brief": "Да, о настоящем."
       }
      ],
      "why": "Во 2-м типе всё наоборот: «было бы» — значит, нет; «не было бы» — значит, есть. И речь о настоящем, а не о прошлом."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Сначала часть с *if* — Past Simple. Потом результат: *would / could / might* + глагол. Одно слово лишнее.",
   "items": [
    {
     "ru": "Если бы я жил у моря, я бы плавал каждый день.",
     "words": [
      "if",
      "I",
      "lived",
      "by",
      "the",
      "sea",
      "I",
      "would",
      "swim",
      "every",
      "day"
     ],
     "answer": "If I lived by the sea, I would swim every day.",
     "why": "Условие — Past Simple (*lived*), результат — *would swim*.",
     "extra": [
      "will"
     ],
     "extraWhy": {
      "will": "*will* — реальное будущее (1-й тип). «…бы» — *would*."
     },
     "alt": [
      "I would swim every day if I lived by the sea."
     ],
     "other": "Начни с If I lived by the sea, потом: I would swim every day.",
     "retry": {
      "ru": "Если бы у меня была собака, я бы гулял с ней каждое утро.",
      "words": [
       "if",
       "I",
       "had",
       "a",
       "dog",
       "I",
       "would",
       "walk",
       "it",
       "every",
       "morning"
      ],
      "answer": "If I had a dog, I would walk it every morning.",
      "why": "Условие — Past Simple (*had*), результат — *would walk*.",
      "extra": [
       "will"
      ],
      "extraWhy": {
       "will": "*will* — реальное будущее (1-й тип). «…бы» — *would*."
      },
      "alt": [
       "I would walk it every morning if I had a dog."
      ],
      "other": "Начни с If I had a dog, потом: I would walk it every morning."
     }
    },
    {
     "ru": "Если бы Том не ел столько чипсов, он мог бы похудеть.",
     "words": [
      "if",
      "Tom",
      "didn't",
      "eat",
      "so",
      "many",
      "crisps",
      "he",
      "could",
      "lose",
      "weight"
     ],
     "answer": "If Tom didn't eat so many crisps, he could lose weight.",
     "why": "Условие — Past Simple (*didn't eat*), результат — «мог бы»: *could lose*.",
     "extra": [
      "can"
     ],
     "extraWhy": {
      "can": "*can* — «может» (реально). «мог бы» — *could*."
     },
     "alt": [
      "Tom could lose weight if he didn't eat so many crisps."
     ],
     "other": "Начни с If Tom didn't eat so many crisps, потом: he could lose weight.",
     "retry": {
      "ru": "Если бы ты больше спал, ты, возможно, лучше учился бы в школе.",
      "words": [
       "if",
       "you",
       "slept",
       "more",
       "you",
       "might",
       "do",
       "better",
       "at",
       "school"
      ],
      "answer": "If you slept more, you might do better at school.",
      "why": "Условие — Past Simple (*slept*), результат — «возможно, …бы»: *might do*.",
      "extra": [
       "may"
      ],
      "extraWhy": {
       "may": "*may* — «может быть» о реальном. Воображаемое «возможно, …бы» — *might*."
      },
      "alt": [
       "You might do better at school if you slept more."
      ],
      "other": "Начни с If you slept more, потом: you might do better at school."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Если бы у меня был миллион…",
   "hint": "Это мечты — 2-й тип: в части с *if* Past Simple, в другой — *would / could / might* + глагол.",
   "items": [
    {
     "names": [
      "Jess",
      "Sam"
     ],
     "scene": "Джесс и Сэм мечтают, что сделали бы, если бы выиграли миллион фунтов.",
     "lines": [
      {
       "who": 0,
       "t": "Sam, what would you do if you ___ a million pounds?",
       "opts": [
        {
         "t": "won",
         "ok": true,
         "why": "Мечта, которая вряд ли сбудется, — 2-й тип. В части с if — Past Simple: *won*."
        },
        {
         "t": "win",
         "why": "*win* — настоящее, так строят 1-й тип (реально). Это мечта: *won*."
        },
        {
         "t": "would win",
         "why": "*would* в часть с if не ставят. Там нужен Past Simple: *won*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Hmm… I ___ a big house with a swimming pool.",
       "opts": [
        {
         "t": "would buy",
         "ok": true,
         "why": "Результат мечты — *would* + глагол: *would buy*."
        },
        {
         "t": "will buy",
         "why": "*will* — реальное будущее. Это мечта: *would buy*."
        },
        {
         "t": "bought",
         "why": "*bought* — Past Simple. Во второй части нужно *would* + глагол: *would buy*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Not me! If I had that much money, I ___ open a healthy café.",
       "opts": [
        {
         "t": "could",
         "ok": true,
         "why": "«*могла бы* открыть» — *could* + глагол."
        },
        {
         "t": "can",
         "why": "*can* — «могу» (реально). Мечта «могла бы» — *could*."
        },
        {
         "t": "could to",
         "why": "После *could* — без to: *could open*."
        }
       ]
      },
      {
       "who": 1,
       "t": "A café? Would you cook there yourself?"
      },
      {
       "who": 0,
       "t": "Maybe! If I ___ cook better, I would.",
       "opts": [
        {
         "t": "could",
         "ok": true,
         "why": "«Если бы я *умела* лучше готовить» — Past Simple от can: *could*."
        },
        {
         "t": "can",
         "why": "В части с if во 2-м типе — прошедшее: can → *could*."
        },
        {
         "t": "would can",
         "why": "Так не говорят: после would нельзя can. Нужно *could*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Well, if you opened a café, I ___ come every day!",
       "opts": [
        {
         "t": "would",
         "ok": true,
         "why": "Результат мечты — *would come*."
        },
        {
         "t": "will",
         "why": "*will* — реальное будущее. Кафе пока только мечта: *would*."
        }
       ]
      }
     ],
     "why": "Мечты и фантазии — 2-й тип: if + Past Simple → *would / could / might* + глагол.",
     "retry": {
      "names": [
       "Lucy",
       "Dan"
      ],
      "scene": "Люси и Дэн мечтают, где бы они жили, если бы могли выбрать любое место на свете.",
      "lines": [
       {
        "who": 0,
        "t": "Dan, where would you live if you ___ choose any place in the world?",
        "opts": [
         {
          "t": "could",
          "ok": true,
          "why": "«Если бы ты *мог* выбрать» — Past Simple от can: *could*."
         },
         {
          "t": "can",
          "why": "В части с if во 2-м типе — прошедшее: can → *could*."
         },
         {
          "t": "would can",
          "why": "Так не говорят: после would нельзя can. Нужно *could*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I ___ on a tropical island.",
        "opts": [
         {
          "t": "would live",
          "ok": true,
          "why": "Результат мечты — *would* + глагол: *would live*."
         },
         {
          "t": "will live",
          "why": "*will* — реальное будущее. Это мечта: *would live*."
         },
         {
          "t": "lived",
          "why": "*lived* — Past Simple. Во второй части нужно *would* + глагол: *would live*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Really? If I lived on an island, I ___ miss my friends.",
        "opts": [
         {
          "t": "might",
          "ok": true,
          "why": "«*возможно*, скучала бы» — *might* + глагол."
         },
         {
          "t": "may",
          "why": "*may* — о реальном «может быть». Здесь воображаемое: *might*."
         },
         {
          "t": "might to",
          "why": "После *might* — без to: *might miss*."
         }
        ]
       },
       {
        "who": 1,
        "t": "But you ___ fresh fruit and fish every day!",
        "opts": [
         {
          "t": "could eat",
          "ok": true,
          "why": "«*могла бы* есть» — *could* + глагол: *could eat*."
         },
         {
          "t": "can eat",
          "why": "*can* — «можешь» (реально). Остров — мечта: *could eat*."
         },
         {
          "t": "could ate",
          "why": "После *could* — начальная форма: *could eat*."
         }
        ]
       },
       {
        "who": 0,
        "t": "True. And if it ___ a whole day to get there, I would visit you.",
        "opts": [
         {
          "t": "didn't take",
          "ok": true,
          "why": "Часть с if во 2-м типе — Past Simple: *didn't take*."
         },
         {
          "t": "doesn't take",
          "why": "*doesn't take* — настоящее (1-й тип). Здесь «если бы»: *didn't take*."
         },
         {
          "t": "wouldn't take",
          "why": "*would* в часть с if не ставят. Там нужен Past Simple: *didn't take*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Deal!"
       }
      ],
      "why": "Мечты и фантазии — 2-й тип: if + Past Simple → *would / could / might* + глагол."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Реально или воображаемо?",
   "hint": "1-й тип: Present Simple → *will* — может случиться. 2-й тип: Past Simple → *would* — воображаем.",
   "items": [
    {
     "cols": [
      "1-й тип: реально, может случиться",
      "2-й тип: воображаем, вряд ли"
     ],
     "cards": [
      {
       "t": "If it's sunny tomorrow, we'll have a picnic.",
       "c": 0,
       "why": "*it's* → *we'll* — 1-й тип: солнце завтра вполне может быть."
      },
      {
       "t": "If I had wings, I would fly to school.",
       "c": 1,
       "why": "*had* → *would fly* — 2-й тип: крыльев нет, это фантазия."
      },
      {
       "t": "If Mum buys some apples, I'll make a pie.",
       "c": 0,
       "why": "*buys* → *I'll make* — 1-й тип: вполне может случиться."
      },
      {
       "t": "If dogs could talk, they would ask for more food.",
       "c": 1,
       "why": "*could* → *would ask* — 2-й тип: собаки не говорят."
      },
      {
       "t": "If you eat this salad, you'll feel full.",
       "c": 0,
       "why": "*eat* → *you'll feel* — 1-й тип: реальная ситуация."
      },
      {
       "t": "If I lived in Italy, I would eat pizza every day.",
       "c": 1,
       "why": "*lived* → *would eat* — 2-й тип: я не живу в Италии."
      }
     ],
     "why": "1-й тип: if + Present Simple → *will* — реальная ситуация. 2-й тип: if + Past Simple → *would* — воображаемая: сейчас этого нет или вряд ли будет.",
     "retry": {
      "cols": [
       "1-й тип: реально, может случиться",
       "2-й тип: воображаем, вряд ли"
      ],
      "cards": [
       {
        "t": "If I finish my homework early, I'll go jogging.",
        "c": 0,
        "why": "*finish* → *I'll go* — 1-й тип: вполне может случиться."
       },
       {
        "t": "If I had a million pounds, I would buy an island.",
        "c": 1,
        "why": "*had* → *would buy* — 2-й тип: миллиона нет, это мечта."
       },
       {
        "t": "If you don't wear a coat, you'll catch a cold.",
        "c": 0,
        "why": "*don't wear* → *you'll catch* — 1-й тип: реальное предупреждение."
       },
       {
        "t": "If cats could cook, they would make fish soup.",
        "c": 1,
        "why": "*could* → *would make* — 2-й тип: кошки не готовят."
       },
       {
        "t": "If we leave now, we'll catch the bus.",
        "c": 0,
        "why": "*leave* → *we'll catch* — 1-й тип: реальная ситуация."
       },
       {
        "t": "If my grandma lived with us, she would cook every day.",
        "c": 1,
        "why": "*lived* → *would cook* — 2-й тип: бабушка с нами не живёт."
       }
      ],
      "why": "1-й тип: if + Present Simple → *will* — реальная ситуация. 2-й тип: if + Past Simple → *would* — воображаемая: сейчас этого нет или вряд ли будет."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Если бы всё было иначе…",
   "hint": "Факт «переворачиваем»: есть → «если бы не было», нет → «если бы было». Условие — Past Simple, результат — *would / could* + глагол. Сокращения тоже засчитаем.",
   "items": [
    {
     "src": "I don't have a bike, so I can't cycle to school.",
     "task": "Начни так: If I …",
     "answers": [
      "If I had a bike, I could cycle to school.",
      "If I had a bike, I would cycle to school.",
      "If I had a bike, I'd cycle to school."
     ],
     "why": "Нет велосипеда → If I *had* a bike; не могу → I *could* cycle.",
     "wrong": [
      {
       "a": [
        "If I have a bike, I can cycle to school.",
        "If I have a bike, I will cycle to school.",
        "If I have a bike, I'll cycle to school."
       ],
       "why": "Это 1-й тип — о реальном. Велосипеда нет, поэтому воображаем: If I *had* a bike, I *could* cycle to school."
      },
      {
       "a": [
        "If I had a bike, I can cycle to school.",
        "If I had a bike, I will cycle to school.",
        "If I had a bike, I'll cycle to school."
       ],
       "why": "Во второй части 2-го типа — *could / would*: I *could* cycle to school."
      }
     ],
     "other": "Условие: If I had a bike, результат: I could (would) + глагол.",
     "retry": {
      "src": "Sophie doesn't know how to swim, so she doesn't go to the pool.",
      "task": "Начни так: If Sophie …",
      "answers": [
       "If Sophie knew how to swim, she would go to the pool.",
       "If Sophie knew how to swim, she'd go to the pool.",
       "If Sophie knew how to swim, she could go to the pool."
      ],
      "why": "Не умеет → If Sophie *knew*; не ходит → she *would go*.",
      "wrong": [
       {
        "a": [
         "If Sophie knows how to swim, she will go to the pool.",
         "If Sophie knows how to swim, she'll go to the pool.",
         "If Sophie knows how to swim, she would go to the pool.",
         "If Sophie knows how to swim, she'd go to the pool."
        ],
        "why": "*knows* — настоящее (1-й тип). Воображаем: If Sophie *knew*…, she *would go*…"
       },
       {
        "a": [
         "If Sophie knew how to swim, she will go to the pool.",
         "If Sophie knew how to swim, she'll go to the pool.",
         "If Sophie knew how to swim, she goes to the pool."
        ],
        "why": "Во второй части 2-го типа — *would*: she *would go* to the pool."
       }
      ],
      "other": "Условие: If Sophie knew how to swim, результат: she would go to the pool."
     }
    },
    {
     "src": "Paul eats a lot of sweets, so he has bad teeth.",
     "task": "Начни так: If Paul …",
     "answers": [
      "If Paul didn't eat so many sweets, he wouldn't have bad teeth.",
      "If Paul did not eat so many sweets, he would not have bad teeth.",
      "If Paul did not eat so many sweets, he wouldn't have bad teeth.",
      "If Paul didn't eat so many sweets, he would not have bad teeth.",
      "If Paul did not eat so many sweets, he'd not have bad teeth.",
      "If Paul didn't eat so many sweets, he'd not have bad teeth.",
      "If Paul didn't eat a lot of sweets, he wouldn't have bad teeth.",
      "If Paul did not eat a lot of sweets, he would not have bad teeth.",
      "If Paul did not eat a lot of sweets, he wouldn't have bad teeth.",
      "If Paul didn't eat a lot of sweets, he would not have bad teeth.",
      "If Paul did not eat a lot of sweets, he'd not have bad teeth.",
      "If Paul didn't eat a lot of sweets, he'd not have bad teeth.",
      "If Paul ate fewer sweets, he wouldn't have bad teeth.",
      "If Paul ate fewer sweets, he would not have bad teeth.",
      "If Paul ate fewer sweets, he'd not have bad teeth.",
      "If Paul didn't eat so many sweets, he would have good teeth.",
      "If Paul did not eat so many sweets, he would have good teeth.",
      "If Paul did not eat so many sweets, he'd have good teeth.",
      "If Paul didn't eat so many sweets, he'd have good teeth.",
      "If Paul didn't eat a lot of sweets, he would have good teeth.",
      "If Paul did not eat a lot of sweets, he would have good teeth.",
      "If Paul did not eat a lot of sweets, he'd have good teeth.",
      "If Paul didn't eat a lot of sweets, he'd have good teeth.",
      "If Paul ate fewer sweets, he would have good teeth.",
      "If Paul ate fewer sweets, he'd have good teeth.",
      "If Paul didn't eat so many sweets, he wouldn't have such bad teeth.",
      "If Paul did not eat so many sweets, he would not have such bad teeth.",
      "If Paul did not eat so many sweets, he wouldn't have such bad teeth.",
      "If Paul didn't eat so many sweets, he would not have such bad teeth.",
      "If Paul did not eat so many sweets, he'd not have such bad teeth.",
      "If Paul didn't eat so many sweets, he'd not have such bad teeth.",
      "If Paul didn't eat sweets, he wouldn't have bad teeth.",
      "If Paul did not eat sweets, he would not have bad teeth.",
      "If Paul did not eat sweets, he wouldn't have bad teeth.",
      "If Paul didn't eat sweets, he would not have bad teeth.",
      "If Paul did not eat sweets, he'd not have bad teeth.",
      "If Paul didn't eat sweets, he'd not have bad teeth."
     ],
     "why": "Ест сладкое → If Paul *didn't eat* so many sweets; зубы плохие → he *wouldn't have* bad teeth.",
     "wrong": [
      {
       "a": [
        "If Paul doesn't eat so many sweets, he won't have bad teeth.",
        "If Paul does not eat so many sweets, he will not have bad teeth.",
        "If Paul does not eat so many sweets, he won't have bad teeth.",
        "If Paul doesn't eat so many sweets, he will not have bad teeth.",
        "If Paul does not eat so many sweets, he'll not have bad teeth.",
        "If Paul doesn't eat so many sweets, he'll not have bad teeth.",
        "If Paul doesn't eat a lot of sweets, he won't have bad teeth.",
        "If Paul does not eat a lot of sweets, he will not have bad teeth.",
        "If Paul does not eat a lot of sweets, he won't have bad teeth.",
        "If Paul doesn't eat a lot of sweets, he will not have bad teeth.",
        "If Paul does not eat a lot of sweets, he'll not have bad teeth.",
        "If Paul doesn't eat a lot of sweets, he'll not have bad teeth."
       ],
       "why": "Это 1-й тип — о реальном будущем. Воображаем: If Paul *didn't eat*…, he *wouldn't have*…"
      },
      {
       "a": [
        "If Paul didn't eat so many sweets, he won't have bad teeth.",
        "If Paul did not eat so many sweets, he will not have bad teeth.",
        "If Paul did not eat so many sweets, he won't have bad teeth.",
        "If Paul didn't eat so many sweets, he will not have bad teeth.",
        "If Paul did not eat so many sweets, he'll not have bad teeth.",
        "If Paul didn't eat so many sweets, he'll not have bad teeth.",
        "If Paul didn't eat a lot of sweets, he won't have bad teeth.",
        "If Paul did not eat a lot of sweets, he will not have bad teeth.",
        "If Paul did not eat a lot of sweets, he won't have bad teeth.",
        "If Paul didn't eat a lot of sweets, he will not have bad teeth.",
        "If Paul did not eat a lot of sweets, he'll not have bad teeth.",
        "If Paul didn't eat a lot of sweets, he'll not have bad teeth."
       ],
       "why": "Во второй части 2-го типа — *would*: he *wouldn't have* bad teeth."
      },
      {
       "a": [
        "If Paul didn't eat so many sweets, he wouldn't had bad teeth.",
        "If Paul did not eat so many sweets, he would not had bad teeth.",
        "If Paul did not eat so many sweets, he wouldn't had bad teeth.",
        "If Paul didn't eat so many sweets, he would not had bad teeth.",
        "If Paul did not eat so many sweets, he'd not had bad teeth.",
        "If Paul didn't eat so many sweets, he'd not had bad teeth.",
        "If Paul didn't eat a lot of sweets, he wouldn't had bad teeth.",
        "If Paul did not eat a lot of sweets, he would not had bad teeth.",
        "If Paul did not eat a lot of sweets, he wouldn't had bad teeth.",
        "If Paul didn't eat a lot of sweets, he would not had bad teeth.",
        "If Paul did not eat a lot of sweets, he'd not had bad teeth.",
        "If Paul didn't eat a lot of sweets, he'd not had bad teeth."
       ],
       "why": "После *would* — начальная форма: *wouldn't have*."
      }
     ],
     "other": "Условие: If Paul didn't eat so many sweets, результат: he wouldn't have bad teeth.",
     "retry": {
      "src": "My sister drinks a lot of cola, so she can't sleep at night.",
      "task": "Начни так: If my sister …",
      "answers": [
       "If my sister didn't drink so much cola, she could sleep at night.",
       "If my sister did not drink so much cola, she could sleep at night.",
       "If my sister didn't drink a lot of cola, she could sleep at night.",
       "If my sister did not drink a lot of cola, she could sleep at night.",
       "If my sister drank less cola, she could sleep at night.",
       "If my sister didn't drink so much cola, she would sleep at night.",
       "If my sister did not drink so much cola, she would sleep at night.",
       "If my sister did not drink so much cola, she'd sleep at night.",
       "If my sister didn't drink so much cola, she'd sleep at night.",
       "If my sister didn't drink a lot of cola, she would sleep at night.",
       "If my sister did not drink a lot of cola, she would sleep at night.",
       "If my sister did not drink a lot of cola, she'd sleep at night.",
       "If my sister didn't drink a lot of cola, she'd sleep at night.",
       "If my sister drank less cola, she would sleep at night.",
       "If my sister drank less cola, she'd sleep at night.",
       "If my sister didn't drink cola, she could sleep at night.",
       "If my sister did not drink cola, she could sleep at night.",
       "If my sister didn't drink so much cola, she could sleep well at night.",
       "If my sister did not drink so much cola, she could sleep well at night.",
       "If my sister didn't drink so much cola, she would sleep well at night.",
       "If my sister did not drink so much cola, she would sleep well at night.",
       "If my sister did not drink so much cola, she'd sleep well at night.",
       "If my sister didn't drink so much cola, she'd sleep well at night."
      ],
      "why": "Пьёт колу → If my sister *didn't drink* so much cola; не может спать → she *could sleep* at night.",
      "wrong": [
       {
        "a": [
         "If my sister doesn't drink so much cola, she can sleep at night.",
         "If my sister does not drink so much cola, she can sleep at night.",
         "If my sister doesn't drink so much cola, she will sleep at night.",
         "If my sister does not drink so much cola, she will sleep at night.",
         "If my sister does not drink so much cola, she'll sleep at night.",
         "If my sister doesn't drink so much cola, she'll sleep at night."
        ],
        "why": "Это 1-й тип — о реальном. Воображаем: If my sister *didn't drink*…, she *could sleep*…"
       },
       {
        "a": [
         "If my sister didn't drink so much cola, she can sleep at night.",
         "If my sister did not drink so much cola, she can sleep at night.",
         "If my sister didn't drink so much cola, she will sleep at night.",
         "If my sister did not drink so much cola, she will sleep at night.",
         "If my sister did not drink so much cola, she'll sleep at night.",
         "If my sister didn't drink so much cola, she'll sleep at night."
        ],
        "why": "Во второй части 2-го типа — *could / would*: she *could sleep* at night."
       }
      ],
      "other": "Условие: If my sister didn't drink so much cola, результат: she could sleep at night."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь обе части: в части с *if* — Past Simple, в другой — *would / could / might* + начальная форма глагола.",
   "items": [
    {
     "s": "If I had more time, I will learn to cook.",
     "bad": 6,
     "fix": [
      "would",
      "could",
      "might"
     ],
     "why": "Во 2-м типе результат — *would* (или could, might) + глагол: I *would* learn.",
     "wrong": [
      {
       "a": [
        "can",
        "may",
        "shall"
       ],
       "why": "Это о реальном. Во 2-м типе — *would / could / might*."
      }
     ],
     "pick": {
      "2": "*had* — Past Simple в части с if, верно.",
      "7": "*learn* — начальная форма после would, верно."
     },
     "retry": {
      "s": "If we lived in the country, we will have lots of animals.",
      "bad": 7,
      "fix": [
       "would",
       "could",
       "might"
      ],
      "why": "Во 2-м типе результат — *would* (или could, might) + глагол: we *would* have.",
      "wrong": [
       {
        "a": [
         "can",
         "may",
         "shall"
        ],
        "why": "Это о реальном. Во 2-м типе — *would / could / might*."
       }
      ],
      "pick": {
       "2": "*lived* — Past Simple в части с if, верно.",
       "8": "*have* — начальная форма после would, верно."
      }
     }
    },
    {
     "s": "If Lily has a cat, she would play with it all day.",
     "bad": 2,
     "fix": [
      "had"
     ],
     "why": "В части с if во 2-м типе — Past Simple: *had*.",
     "wrong": [
      {
       "a": [
        "have"
       ],
       "why": "Это настоящее. Во 2-м типе в части с if — Past Simple: *had*."
      },
      {
       "a": [
        "would have"
       ],
       "why": "*would* в часть с if не ставят. Там нужен Past Simple: *had*."
      }
     ],
     "pick": {
      "6": "*would* + глагол во второй части — верно.",
      "7": "*play* — начальная форма после would, верно."
     },
     "retry": {
      "s": "If my dad doesn't work so hard, he would spend more time with us.",
      "bad": 3,
      "fix": [
       "didn't"
      ],
      "why": "В части с if во 2-м типе — Past Simple: *didn't* work.",
      "wrong": [
       {
        "a": [
         "don't"
        ],
        "why": "Это настоящее. Во 2-м типе в части с if — Past Simple: *didn't*."
       },
       {
        "a": [
         "wouldn't"
        ],
        "why": "*would* в часть с if не ставят. Там нужен Past Simple: *didn't*."
       }
      ],
      "pick": {
       "8": "*would* + глагол во второй части — верно.",
       "9": "*spend* — начальная форма после would, верно."
      }
     }
    },
    {
     "s": "If you ate less sugar, you would felt better.",
     "bad": 7,
     "fix": [
      "feel"
     ],
     "why": "После *would* — начальная форма глагола: *feel*.",
     "wrong": [
      {
       "a": [
        "feeling",
        "feels",
        "to feel"
       ],
       "why": "После *would* — начальная форма: *feel*."
      }
     ],
     "pick": {
      "2": "*ate* — Past Simple в части с if, верно.",
      "6": "*would* во второй части — верно; ошибка в глаголе после него."
     },
     "retry": {
      "s": "If Max went to bed earlier, he wouldn't was so tired.",
      "bad": 8,
      "fix": [
       "be"
      ],
      "why": "После *wouldn't* — начальная форма глагола: *be*.",
      "wrong": [
       {
        "a": [
         "were",
         "is",
         "being",
         "been"
        ],
        "why": "После *wouldn't* — начальная форма: *be*."
       }
      ],
      "pick": {
       "2": "*went* — Past Simple в части с if, верно.",
       "7": "*wouldn't* во второй части — верно; ошибка в глаголе после него."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "2-й тип узнаём по Past Simple в части с *if* и *would / could / might* в другой части.",
   "items": [
    {
     "q": "Четыре предложения — о воображаемой ситуации (2-й тип). Одно — о реальной. Найди его.",
     "cards": [
      {
       "t": "If I had a horse, I would ride it every day.",
       "why": "Подходит: had → would ride — 2-й тип, лошади нет."
      },
      {
       "t": "If we had more money, we could travel.",
       "why": "Подходит: had → could travel — 2-й тип, денег нет."
      },
      {
       "t": "If it rains, we'll stay at home.",
       "ok": true,
       "why": "Это 1-й тип: rains → we'll stay — реальная ситуация, дождь вполне может пойти."
      },
      {
       "t": "If you ate more fish, you might be healthier.",
       "why": "Подходит: ate → might be — 2-й тип, воображаем."
      },
      {
       "t": "If my cat could talk, it would complain about its food.",
       "why": "Подходит: could → would complain — 2-й тип, фантазия."
      }
     ],
     "why": "2-й тип: if + Past Simple → *would / could / might* + глагол. 1-й тип: if + Present Simple → *will*.",
     "retry": {
      "q": "Четыре предложения — о воображаемой ситуации (2-й тип). Одно — о реальной. Найди его.",
      "cards": [
       {
        "t": "If I knew Chinese, I could read this menu.",
        "why": "Подходит: knew → could read — 2-й тип, китайского я не знаю."
       },
       {
        "t": "If you exercised more, you would feel stronger.",
        "why": "Подходит: exercised → would feel — 2-й тип, воображаем."
       },
       {
        "t": "If Ann doesn't hurry, she'll miss the bus.",
        "ok": true,
        "why": "Это 1-й тип: doesn't hurry → she'll miss — реальная ситуация."
       },
       {
        "t": "If we lived in Spain, we would eat lots of oranges.",
        "why": "Подходит: lived → would eat — 2-й тип, мы не живём в Испании."
       },
       {
        "t": "If he didn't watch TV all day, he might read more.",
        "why": "Подходит: didn't watch → might read — 2-й тип, воображаем."
       }
      ],
      "why": "2-й тип: if + Past Simple → *would / could / might* + глагол. 1-й тип: if + Present Simple → *will*."
     }
    }
   ]
  }
 ]
};
