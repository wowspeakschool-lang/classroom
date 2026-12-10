/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-present-perfect-form",
 "grade": 8,
 "group": "10+",
 "module": "Module 2 · Food & Shopping",
 "topic": "Present Perfect",
 "title": "Present Perfect: I have cooked, she has tried, they've stopped",
 "memo": {
  "rule": "Present Perfect = *have / has + третья форма глагола*. У правильных глаголов третья форма — это глагол + {o:-ed}: cook → cook{o:ed}.",
  "tables": [
   {
    "title": "have или has",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "*I / you / we / they*",
      "I {b:have} cook{o:ed} dinner. = I{b:'ve} cooked…\nЯ приготовил ужин."
     ],
     [
      "*he / she / it*",
      "She {b:has} bak{o:ed} a cake. = She{b:'s} baked…\nОна испекла торт."
     ]
    ]
   },
   {
    "title": "Третья форма: + ed",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "обычно {o:+ed}",
      "cook → cook{o:ed}, order → order{o:ed}\nготовить, заказывать"
     ],
     [
      "на -e → {o:+d}",
      "bake → bake{o:d}, taste → taste{o:d}\nпечь, пробовать на вкус"
     ],
     [
      "согласная + y → {o:ied}",
      "try → tr{o:ied}, fry → fr{o:ied}\nпробовать, жарить"
     ],
     [
      "гласная + y → {o:+ed}",
      "enjoy → enjoy{o:ed}, stay → stay{o:ed}\nнаслаждаться, оставаться"
     ],
     [
      "короткий глагол:\nгласная + согласная в конце → *удвоить*",
      "stop → stop{o:ped}, chop → chop{o:ped}\nостановиться, нарезать"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She have cooked lunch.",
    "good": "She has cooked lunch.",
    "why": "he / she / it — *has*."
   },
   {
    "bad": "We have tryed sushi.",
    "good": "We have tried sushi.",
    "why": "Согласная + y → *ied*: tried."
   },
   {
    "bad": "He has stoped eating sweets.",
    "good": "He has stopped eating sweets.",
    "why": "stop — короткий глагол, p удваивается."
   }
  ],
  "remember": "*has* — с he / she / it и с одним человеком или предметом: Mum has, my friend has, the shop has. Все остальные — *have*.",
  "note": "Сокращения: I've, you've, we've, they've; he's, she's, it's (здесь 's = has).",
  "examples": [
   {
    "en": "Dad has cooked a delicious dinner.",
    "ru": "Папа приготовил вкусный ужин."
   },
   {
    "en": "We've ordered two pizzas.",
    "ru": "Мы заказали две пиццы."
   },
   {
    "en": "My sister has tried Japanese food.",
    "ru": "Моя сестра пробовала японскую еду."
   },
   {
    "en": "The shop has stopped selling fresh bread.",
    "ru": "Магазин перестал продавать свежий хлеб."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Как образуется третья форма?",
   "say": "Разложи глаголы по тому, как пишется их третья форма.",
   "hint": "Обычно +ed; на -e → +d; согласная + y → ied; короткий глагол с гласной + согласной в конце → удвой последнюю букву.",
   "items": [
    {
     "cols": [
      "*+ed*",
      "*+d*",
      "*y → ied*",
      "*удвоить*"
     ],
     "why": "cook, order, enjoy → +ed; bake, taste → +d; try, carry → ied; stop, chop → удвоение.",
     "cards": [
      {
       "t": "cook",
       "c": 0,
       "why": "Обычный глагол → *cooked*."
      },
      {
       "t": "order",
       "c": 0,
       "why": "Обычный глагол → *ordered*."
      },
      {
       "t": "enjoy",
       "c": 0,
       "why": "Перед y гласная o → просто +ed: *enjoyed*."
      },
      {
       "t": "bake",
       "c": 1,
       "why": "Кончается на -e → +d: *baked*."
      },
      {
       "t": "taste",
       "c": 1,
       "why": "Кончается на -e → +d: *tasted*."
      },
      {
       "t": "try",
       "c": 2,
       "why": "Согласная + y → ied: *tried*."
      },
      {
       "t": "carry",
       "c": 2,
       "why": "Согласная + y → ied: *carried*."
      },
      {
       "t": "stop",
       "c": 3,
       "why": "Короткий глагол, гласная + согласная → *stopped*."
      },
      {
       "t": "chop",
       "c": 3,
       "why": "Короткий глагол, гласная + согласная → *chopped*."
      }
     ],
     "retry": {
      "cols": [
       "*+ed*",
       "*+d*",
       "*y → ied*",
       "*удвоить*"
      ],
      "why": "wash, boil, play → +ed; slice, prepare → +d; fry, tidy → ied; plan, shop → удвоение.",
      "cards": [
       {
        "t": "wash",
        "c": 0,
        "why": "Обычный глагол → *washed*."
       },
       {
        "t": "boil",
        "c": 0,
        "why": "Обычный глагол → *boiled*."
       },
       {
        "t": "play",
        "c": 0,
        "why": "Перед y гласная a → просто +ed: *played*."
       },
       {
        "t": "slice",
        "c": 1,
        "why": "Кончается на -e → +d: *sliced*."
       },
       {
        "t": "prepare",
        "c": 1,
        "why": "Кончается на -e → +d: *prepared*."
       },
       {
        "t": "fry",
        "c": 2,
        "why": "Согласная + y → ied: *fried*."
       },
       {
        "t": "tidy",
        "c": 2,
        "why": "Согласная + y → ied: *tidied*."
       },
       {
        "t": "plan",
        "c": 3,
        "why": "Короткий глагол, гласная + согласная → *planned*."
       },
       {
        "t": "shop",
        "c": 3,
        "why": "Короткий глагол, гласная + согласная → *shopped*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь глагол в Present Perfect",
   "say": "Впиши have или has и третью форму глагола из скобок.",
   "hint": "he / she / it, один человек → *has*; I / you / we / they → *have*. Третья форма: +ed, +d, ied или удвоение.",
   "items": [
    {
     "q": "Mum ___ (bake) some biscuits for the party.",
     "answers": [
      "has baked"
     ],
     "why": "Мама — одна (she) → *has*; bake кончается на -e → *baked*.",
     "wrong": [
      {
       "a": [
        "have baked"
       ],
       "why": "Мама — это she → *has*, не have."
      },
      {
       "a": [
        "has baken",
        "has bakeed",
        "has bakd"
       ],
       "why": "bake кончается на -e → просто +d: *baked*."
      }
     ],
     "other": "Нужно: has/have + третья форма bake.",
     "retry": {
      "q": "Grandad ___ (grill) some sausages in the garden.",
      "answers": [
       "has grilled"
      ],
      "why": "Дедушка — один (he) → *has*; grill → *grilled*.",
      "wrong": [
       {
        "a": [
         "have grilled"
        ],
        "why": "Дедушка — это he → *has*, не have."
       },
       {
        "a": [
         "has griled"
        ],
        "why": "Последняя буква не удваивается — в grill уже две l: *grilled*."
       }
      ],
      "other": "Нужно: has/have + третья форма grill."
     }
    },
    {
     "q": "We ___ (try) Thai food for the first time.",
     "answers": [
      "have tried",
      "'ve tried"
     ],
     "why": "We → *have*; согласная + y → *tried*.",
     "wrong": [
      {
       "a": [
        "has tried"
       ],
       "why": "С we — *have*, не has."
      },
      {
       "a": [
        "have tryed",
        "have tryied"
       ],
       "why": "Согласная + y → ied: *tried*."
      }
     ],
     "other": "Нужно: have + третья форма try.",
     "retry": {
      "q": "My parents ___ (carry) all the shopping home.",
      "answers": [
       "have carried",
       "'ve carried"
      ],
      "why": "My parents = they → *have*; согласная + y → *carried*.",
      "wrong": [
       {
        "a": [
         "has carried"
        ],
        "why": "Родителей двое (they) → *have*."
       },
       {
        "a": [
         "have carryed",
         "have caried"
        ],
        "why": "Согласная + y → ied, r остаётся двойной: *carried*."
       }
      ],
      "other": "Нужно: have + третья форма carry."
     }
    },
    {
     "q": "Oh no! The cat ___ (drop) my sandwich on the floor.",
     "answers": [
      "has dropped",
      "'s dropped"
     ],
     "why": "The cat = it → *has*; drop — короткий глагол → *dropped*.",
     "wrong": [
      {
       "a": [
        "have dropped"
       ],
       "why": "Кошка одна (it) → *has*."
      },
      {
       "a": [
        "has droped"
       ],
       "why": "drop — короткий глагол, p удваивается: *dropped*."
      }
     ],
     "other": "Нужно: has + третья форма drop.",
     "retry": {
      "q": "Look! Tom ___ (chop) all the onions.",
      "answers": [
       "has chopped",
       "'s chopped"
      ],
      "why": "Tom = he → *has*; chop — короткий глагол → *chopped*.",
      "wrong": [
       {
        "a": [
         "have chopped"
        ],
        "why": "Том один (he) → *has*."
       },
       {
        "a": [
         "has choped"
        ],
        "why": "chop — короткий глагол, p удваивается: *chopped*."
       }
      ],
      "other": "Нужно: has + третья форма chop."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди третью форму",
   "hint": "Третья форма стоит сразу после have / has и у правильных глаголов кончается на -ed.",
   "items": [
    {
     "task": "Нажми на все глаголы в третьей форме (после has).",
     "text": "What a busy morning! Dad has cooked breakfast for everyone. He has fried some eggs and has warmed the milk. Mum has tasted his pancakes and she has added more sugar.",
     "ok": [
      6,
      12,
      17,
      22,
      28
     ],
     "notes": {
      "5": "*has* — это помощник; третья форма идёт сразу после него.",
      "2": "*busy* — «занятой», это не глагол.",
      "24": "*pancakes* — «блинчики», это не глагол."
     },
     "why": "После has: cooked, fried, warmed, tasted, added — третьи формы правильных глаголов.",
     "retry": {
      "task": "Нажми на все глаголы в третьей форме (после has / have).",
      "text": "The café is ready for the party. Kate has cleaned the tables and has washed the cups. Sam has filled the fridge with juice. They have decorated the room with balloons.",
      "ok": [
       9,
       14,
       19,
       26
      ],
      "notes": {
       "8": "*has* — это помощник; третья форма идёт сразу после него.",
       "3": "*ready* — «готовый», это не глагол в третьей форме.",
       "30": "*balloons* — «воздушные шары», это не глагол."
      },
      "why": "После has/have: cleaned, washed, filled, decorated — третьи формы правильных глаголов."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Готовим вечеринку",
   "hint": "he / she / it → *has*, I / we / they → *have*. Следи за написанием: chopped, tidied, prepared.",
   "items": [
    {
     "names": [
      "Emma",
      "Josh"
     ],
     "scene": "Эмма и Джош готовятся к вечеринке.",
     "lines": [
      {
       "who": 0,
       "t": "The guests are coming at six. Is everything ready?"
      },
      {
       "who": 1,
       "t": "Almost! I ___ the vegetables for the salad.",
       "opts": [
        {
         "t": "have chopped",
         "ok": true,
         "why": "I → *have*; chop — короткий глагол → *chopped*."
        },
        {
         "t": "has chopped",
         "why": "С I — *have*, не has."
        },
        {
         "t": "have choped",
         "why": "chop — короткий глагол, p удваивается: *chopped*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great. And Mum ___ a big chocolate cake.",
       "opts": [
        {
         "t": "has baked",
         "ok": true,
         "why": "Mum = she → *has*; bake → *baked*."
        },
        {
         "t": "have baked",
         "why": "Мама — это she → *has*."
        },
        {
         "t": "has bakeed",
         "why": "bake кончается на -e → просто +d: *baked*."
        }
       ]
      },
      {
       "who": 1,
       "t": "What about the living room?"
      },
      {
       "who": 0,
       "t": "Don't worry. The twins ___ it.",
       "opts": [
        {
         "t": "have tidied",
         "ok": true,
         "why": "The twins = they → *have*; согласная + y → *tidied*."
        },
        {
         "t": "has tidied",
         "why": "Близнецов двое (they) → *have*."
        },
        {
         "t": "have tidyed",
         "why": "Согласная + y → ied: *tidied*."
        }
       ]
      }
     ],
     "why": "I have chopped, Mum has baked, the twins have tidied: has — he/she/it, have — остальные; третья форма — по правилам -ed.",
     "retry": {
      "names": [
       "Emma",
       "Josh"
      ],
      "scene": "Эмма и Джош после школьной ярмарки.",
      "lines": [
       {
        "who": 1,
        "t": "The school fair is over. How did our stall do?"
       },
       {
        "who": 0,
        "t": "Brilliant! We ___ fifty pounds.",
        "opts": [
         {
          "t": "have earned",
          "ok": true,
          "why": "We → *have*; earn → *earned*."
         },
         {
          "t": "has earned",
          "why": "С we — *have*, не has."
         },
         {
          "t": "have earnd",
          "why": "earn — обычный глагол, +ed: *earned*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And Mr Hill ___ the money.",
        "opts": [
         {
          "t": "has counted",
          "ok": true,
          "why": "Mr Hill = he → *has*; count → *counted*."
         },
         {
          "t": "have counted",
          "why": "Мистер Хилл — он (he) → *has*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, and he ___ to give it to the children's hospital.",
        "opts": [
         {
          "t": "has planned",
          "ok": true,
          "why": "he → *has*; plan — короткий глагол → *planned*."
         },
         {
          "t": "has planed",
          "why": "plan — короткий глагол, n удваивается: *planned*."
         },
         {
          "t": "have planned",
          "why": "С he — *has*."
         }
        ]
       }
      ],
      "why": "We have earned, Mr Hill has counted, he has planned: has — he/she/it, have — остальные."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Проверь have/has (he / she / it — has) и написание третьей формы: ied, удвоение, +d.",
   "items": [
    {
     "s": "Kate has tryed the new café in town.",
     "bad": 2,
     "fix": [
      "tried"
     ],
     "why": "Согласная + y → ied: *tried*.",
     "wrong": [
      {
       "a": [
        "tryied",
        "tryd"
       ],
       "why": "y меняется на i, потом +ed: *tried*."
      }
     ],
     "pick": {
      "1": "*has* — верно: Kate = she."
     },
     "retry": {
      "s": "Dad has fryed some potatoes for dinner.",
      "bad": 2,
      "fix": [
       "fried"
      ],
      "why": "Согласная + y → ied: *fried*.",
      "wrong": [
       {
        "a": [
         "fryied",
         "fryd"
        ],
        "why": "y меняется на i, потом +ed: *fried*."
       }
      ],
      "pick": {
       "1": "*has* — верно: Dad = he."
      }
     }
    },
    {
     "s": "My friends has ordered a huge pizza.",
     "bad": 2,
     "fix": [
      "have"
     ],
     "why": "My friends = they → *have*.",
     "wrong": [
      {
       "a": [
        "is",
        "are"
       ],
       "why": "В Present Perfect нужен *have/has*; friends = they → *have*."
      }
     ],
     "pick": {
      "3": "*ordered* — верно: order + ed."
     },
     "retry": {
      "s": "The supermarket have opened a new bakery.",
      "bad": 2,
      "fix": [
       "has"
      ],
      "why": "The supermarket = it → *has*.",
      "wrong": [
       {
        "a": [
         "is",
         "are"
        ],
        "why": "В Present Perfect нужен *have/has*; supermarket = it → *has*."
       }
      ],
      "pick": {
       "3": "*opened* — верно: open + ed."
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Переделай в Present Perfect",
   "say": "Поставь глагол в Present Perfect. Сокращения (I've, she's) тоже засчитаем.",
   "hint": "have / has + третья форма. he / she / it → *has*.",
   "items": [
    {
     "src": "I cook dinner.",
     "task": "Present Perfect: I … dinner.",
     "answers": [
      "I have cooked dinner.",
      "I've cooked dinner."
     ],
     "why": "I → *have* + cooked.",
     "wrong": [
      {
       "a": [
        "I has cooked dinner."
       ],
       "why": "С I — *have*."
      },
      {
       "a": [
        "I have cook dinner."
       ],
       "why": "После have — третья форма: *cooked*."
      }
     ],
     "other": "Нужно: I have + cooked + dinner.",
     "retry": {
      "src": "We wash the dishes.",
      "task": "Present Perfect: We … the dishes.",
      "answers": [
       "We have washed the dishes.",
       "We've washed the dishes."
      ],
      "why": "We → *have* + washed.",
      "wrong": [
       {
        "a": [
         "We has washed the dishes."
        ],
        "why": "С we — *have*."
       },
       {
        "a": [
         "We have wash the dishes."
        ],
        "why": "После have — третья форма: *washed*."
       }
      ],
      "other": "Нужно: We have + washed + the dishes."
     }
    },
    {
     "src": "My brother tidies his room.",
     "task": "Present Perfect: My brother … his room.",
     "answers": [
      "My brother has tidied his room.",
      "My brother's tidied his room."
     ],
     "why": "My brother = he → *has*; tidy → *tidied* (согласная + y → ied).",
     "wrong": [
      {
       "a": [
        "My brother have tidied his room."
       ],
       "why": "Брат один (he) → *has*."
      },
      {
       "a": [
        "My brother has tidyed his room."
       ],
       "why": "Согласная + y → ied: *tidied*."
      },
      {
       "a": [
        "My brother has tidies his room."
       ],
       "why": "После has — третья форма: *tidied*."
      }
     ],
     "other": "Нужно: My brother has + tidied + his room.",
     "retry": {
      "src": "Lucy studies the menu.",
      "task": "Present Perfect: Lucy … the menu.",
      "answers": [
       "Lucy has studied the menu.",
       "Lucy's studied the menu."
      ],
      "why": "Lucy = she → *has*; study → *studied* (согласная + y → ied).",
      "wrong": [
       {
        "a": [
         "Lucy have studied the menu."
        ],
        "why": "Люси одна (she) → *has*."
       },
       {
        "a": [
         "Lucy has studyed the menu."
        ],
        "why": "Согласная + y → ied: *studied*."
       },
       {
        "a": [
         "Lucy has studies the menu."
        ],
        "why": "После has — третья форма: *studied*."
       }
      ],
      "other": "Нужно: Lucy has + studied + the menu."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "he / she / it → has, остальные → have. Третья форма: +ed, +d, ied, удвоение; после гласной y не меняется (enjoyed).",
   "items": [
    {
     "q": "Правильно ли написано предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "has — he/she/it; have — I/you/we/they. Третья форма правильных глаголов — по правилам -ed.",
     "rows": [
      {
       "s": "We have enjoyed the meal.",
       "ok": true,
       "why": "We → have; перед y гласная → *enjoyed*. Всё верно.",
       "brief": "enjoy → enjoyed."
      },
      {
       "s": "The waiter has stoped at our table.",
       "ok": false,
       "why": "stop — короткий глагол, p удваивается: *stopped*.",
       "brief": "Нужно stopped."
      },
      {
       "s": "Ann's boiled the potatoes.",
       "ok": true,
       "why": "Ann's = Ann has; boil → *boiled*. Всё верно.",
       "brief": "Ann's = Ann has."
      },
      {
       "s": "They has prepared a picnic.",
       "ok": false,
       "why": "They → *have*: They have prepared a picnic.",
       "brief": "They → have."
      },
      {
       "s": "I've peeled the apples.",
       "ok": true,
       "why": "I've = I have; peel → *peeled*. Всё верно.",
       "brief": "I've peeled."
      }
     ],
     "retry": {
      "q": "Правильно ли написано предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "has — he/she/it; have — I/you/we/they. Третья форма правильных глаголов — по правилам -ed.",
      "rows": [
       {
        "s": "She has mixed the flour and the butter.",
        "ok": true,
        "why": "She → has; mix → *mixed*. Всё верно.",
        "brief": "She has mixed."
       },
       {
        "s": "Mum has plaied with the baby.",
        "ok": false,
        "why": "Перед y гласная a → просто +ed: *played*.",
        "brief": "Нужно played."
       },
       {
        "s": "We've stayed at home all day.",
        "ok": true,
        "why": "We've = We have; stay → *stayed*. Всё верно.",
        "brief": "We've stayed."
       },
       {
        "s": "My cousins has visited us.",
        "ok": false,
        "why": "My cousins = they → *have visited*.",
        "brief": "They → have."
       },
       {
        "s": "He has shoped at the market.",
        "ok": false,
        "why": "shop — короткий глагол, p удваивается: *shopped*.",
        "brief": "Нужно shopped."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "y → ied, только если перед y согласная. После гласной просто +ed: played.",
   "items": [
    {
     "q": "У трёх глаголов третья форма на -ied. У какого — нет?",
     "why": "try, fry, carry: согласная + y → ied. play: перед y гласная → played.",
     "cards": [
      {
       "t": "play",
       "ok": true,
       "why": "Перед y гласная a → просто +ed: *played*. Это лишнее."
      },
      {
       "t": "try",
       "why": "Согласная + y → *tried*. Подходит."
      },
      {
       "t": "fry",
       "why": "Согласная + y → *fried*. Подходит."
      },
      {
       "t": "carry",
       "why": "Согласная + y → *carried*. Подходит."
      }
     ],
     "retry": {
      "q": "У трёх глаголов в третьей форме удваивается последняя буква. У какого — нет?",
      "why": "stop, chop, plan — удвоение. cook — две гласные перед k, просто +ed: cooked.",
      "cards": [
       {
        "t": "cook",
        "ok": true,
        "why": "Перед k две гласные (oo) → просто +ed: *cooked*. Это лишнее."
       },
       {
        "t": "stop",
        "why": "Короткий глагол → *stopped*. Подходит."
       },
       {
        "t": "chop",
        "why": "Короткий глагол → *chopped*. Подходит."
       },
       {
        "t": "plan",
        "why": "Короткий глагол → *planned*. Подходит."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Подлежащее + have/has + третья форма + остальное.",
   "items": [
    {
     "ru": "Мама испекла печенье.",
     "words": [
      "Mum",
      "has",
      "baked",
      "some",
      "biscuits"
     ],
     "extra": [
      "have"
     ],
     "answer": "Mum has baked some biscuits.",
     "why": "Mum = she → *has baked*.",
     "extraWhy": {
      "have": "Мама — это she → нужен *has*, а не have."
     },
     "retry": {
      "ru": "Папа помыл машину.",
      "words": [
       "Dad",
       "has",
       "washed",
       "the",
       "car"
      ],
      "extra": [
       "have"
      ],
      "answer": "Dad has washed the car.",
      "why": "Dad = he → *has washed*.",
      "extraWhy": {
       "have": "Папа — это he → нужен *has*, а не have."
      }
     }
    },
    {
     "ru": "Мы заказали две пиццы.",
     "words": [
      "We",
      "have",
      "ordered",
      "two",
      "pizzas"
     ],
     "extra": [
      "has"
     ],
     "answer": "We have ordered two pizzas.",
     "why": "We → *have ordered*.",
     "extraWhy": {
      "has": "С we — *have*, а не has."
     },
     "retry": {
      "ru": "Они приготовили обед.",
      "words": [
       "They",
       "have",
       "cooked",
       "lunch"
      ],
      "extra": [
       "has"
      ],
      "answer": "They have cooked lunch.",
      "why": "They → *have cooked*.",
      "extraWhy": {
       "has": "С they — *have*, а не has."
      }
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Глагол и его третья форма",
   "hint": "+ed, +d (на -e), ied (согласная + y), удвоение (stop → stopped).",
   "items": [
    {
     "pairs": [
      {
       "l": "taste",
       "r": "tasted",
       "why": "На -e → +d."
      },
      {
       "l": "study",
       "r": "studied",
       "why": "Согласная + y → ied."
      },
      {
       "l": "enjoy",
       "r": "enjoyed",
       "why": "Гласная + y → +ed."
      },
      {
       "l": "drop",
       "r": "dropped",
       "why": "Короткий глагол → удвоение."
      },
      {
       "l": "explain",
       "r": "explained",
       "why": "Обычный глагол → +ed."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "slice",
        "r": "sliced",
        "why": "На -e → +d."
       },
       {
        "l": "carry",
        "r": "carried",
        "why": "Согласная + y → ied."
       },
       {
        "l": "stay",
        "r": "stayed",
        "why": "Гласная + y → +ed."
       },
       {
        "l": "plan",
        "r": "planned",
        "why": "Короткий глагол → удвоение."
       },
       {
        "l": "boil",
        "r": "boiled",
        "why": "Обычный глагол → +ed."
       }
      ]
     }
    }
   ]
  }
 ]
};
