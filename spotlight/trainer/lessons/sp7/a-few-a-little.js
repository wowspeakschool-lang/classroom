/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-a-few-a-little",
 "grade": 7,
 "group": "10+",
 "module": "Module 9 · Shopping time",
 "topic": "a few/a little",
 "title": "a few, a little, few, little",
 "video": "10+/10+/13+/Quantifiers extended + travel/27.07 Quantifiers extended + travel.mp4",
 "memo": {
  "rule": "*a few / a little* — «несколько, немного»: есть, и этого хватает. *few / little* без a — «мало», почти нет. {o:few} — с тем, что можно посчитать (мн. ч.), {b:little} — с неисчисляемым.",
  "table": {
   "head": [
    "",
    "Мн. ч. (coins)",
    "Неисчисляемое (money)"
   ],
   "rows": [
    [
     "{g:Немного}\nесть, хватает",
     "I've got {g:a} {o:few} coins.\nУ меня есть несколько монет.",
     "I've got {g:a} {b:little} money.\nУ меня есть немного денег."
    ],
    [
     "{r:Мало}\nпочти нет",
     "There are {o:few} shops here.\nЗдесь мало магазинов.",
     "We've got {b:little} time.\nУ нас мало времени."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "a few bread",
    "good": "a little bread",
    "why": "*bread* — неисчисляемое: *a little*."
   },
   {
    "bad": "a little apples",
    "good": "a few apples",
    "why": "*apples* можно посчитать: *a few*."
   },
   {
    "bad": "I've got little money. I can pay.",
    "good": "I've got a little money. I can pay.",
    "why": "Деньги есть, хватает — *a little*. Без a — «мало»."
   }
  ],
  "remember": "Есть {g:a} — есть немного: *a few, a little*. Нет a — мало: *few, little*.",
  "note": "После *few / little* часто говорят, что нужно ещё: There's little bread. Let's buy some.",
  "examples": [
   {
    "en": "There are a few nice shops in our street.",
    "ru": "На нашей улице есть несколько хороших магазинов."
   },
   {
    "en": "Can I have a little milk in my tea, please?",
    "ru": "Можно мне немного молока в чай?"
   },
   {
    "en": "Hurry up! We've got little time.",
    "ru": "Скорее! У нас мало времени."
   },
   {
    "en": "There's little bread. Let's go to the baker's.",
    "ru": "Хлеба мало. Пойдём в булочную."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Найди перевод",
   "hint": "*a few* — «несколько», *a little* — «немного». Без a (*few, little*) — «мало».",
   "items": [
    {
     "pairs": [
      {
       "l": "I've got a few coins.",
       "r": "У меня есть несколько монет.",
       "why": "*a few* — «несколько»: монеты есть."
      },
      {
       "l": "I've got few coins.",
       "r": "У меня мало монет.",
       "why": "*few* без a — «мало»."
      },
      {
       "l": "There's a little milk.",
       "r": "Есть немного молока.",
       "why": "*a little* — «немного»: молоко есть."
      },
      {
       "l": "There's little milk.",
       "r": "Молока мало.",
       "why": "*little* без a — «мало»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "She has got a few friends.",
        "r": "У неё есть несколько друзей.",
        "why": "*a few* — «несколько»: друзья есть."
       },
       {
        "l": "She has got few friends.",
        "r": "У неё мало друзей.",
        "why": "*few* без a — «мало»."
       },
       {
        "l": "We've got a little time.",
        "r": "У нас есть немного времени.",
        "why": "*a little* — «немного»: время есть."
       },
       {
        "l": "We've got little time.",
        "r": "У нас мало времени.",
        "why": "*little* без a — «мало»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери слово",
   "hint": "Можно посчитать (мн. ч.) — *a few / few*, нельзя — *a little / little*. Хватает — с a; мало, почти нет — без a.",
   "items": [
    {
     "q": "Can I have ___ sugar in my coffee, please?",
     "opts": [
      {
       "t": "a little",
       "ok": true,
       "why": "*sugar* — неисчисляемое, «немного» — *a little*."
      },
      {
       "t": "a few",
       "why": "*a few* — с тем, что можно посчитать. Сахар — неисчисляемое: *a little*."
      }
     ],
     "retry": {
      "q": "Could you put ___ cheese on my sandwich, please?",
      "opts": [
       {
        "t": "a little",
        "ok": true,
        "why": "*cheese* — неисчисляемое, «немного» — *a little*."
       },
       {
        "t": "a few",
        "why": "*a few* — с тем, что можно посчитать. Сыр — неисчисляемое: *a little*."
       }
      ]
     }
    },
    {
     "q": "I need ___ things from the shop: bread, milk and eggs.",
     "opts": [
      {
       "t": "a few",
       "ok": true,
       "why": "Вещи можно посчитать (three things): *a few*."
      },
      {
       "t": "a little",
       "why": "*a little* — с неисчисляемыми. *things* можно посчитать: *a few*."
      }
     ],
     "retry": {
      "q": "We bought ___ presents for Granny's birthday.",
      "opts": [
       {
        "t": "a few",
        "ok": true,
        "why": "Подарки можно посчитать: *a few* presents."
       },
       {
        "t": "a little",
        "why": "*a little* — с неисчисляемыми. Подарки можно посчитать: *a few*."
       }
      ]
     }
    },
    {
     "q": "Hurry up! The shop closes soon — we've got ___ time.",
     "opts": [
      {
       "t": "little",
       "ok": true,
       "why": "Надо спешить — времени мало: *little* без a."
      },
      {
       "t": "a little",
       "why": "*a little* — «немного есть, хватает». А тут надо спешить — времени мало: *little*."
      },
      {
       "t": "few",
       "why": "*few* — с тем, что можно посчитать. *time* — неисчисляемое: *little*."
      }
     ],
     "retry": {
      "q": "Sorry, I can't buy it. I've got ___ money — only 50p.",
      "opts": [
       {
        "t": "little",
        "ok": true,
        "why": "Купить не можем — денег мало: *little* без a."
       },
       {
        "t": "a little",
        "why": "*a little* — «немного есть, хватает». А купить не получается — денег мало: *little*."
       },
       {
        "t": "few",
        "why": "*few* — с тем, что можно посчитать. *money* — неисчисляемое: *little*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Немного или мало?",
   "say": "Разложи предложения по смыслу.",
   "hint": "Ищи *a*: *a few / a little* — немного есть. Без a — мало. Подсказкой бывает и конец фразы.",
   "items": [
    {
     "cols": [
      "Немного есть (хватает)",
      "Мало (почти нет)"
     ],
     "why": "*a few / a little* — немного есть, хватает. *few / little* без a — мало, почти нет.",
     "cards": [
      {
       "t": "We've got a few eggs — let's make an omelette!",
       "c": 0,
       "why": "*a few eggs* — яйца есть, на омлет хватит."
      },
      {
       "t": "There's a little money in my purse. Let's buy ice cream!",
       "c": 0,
       "why": "*a little money* — деньги есть, на мороженое хватит."
      },
      {
       "t": "Tim has got a few friends in his new class.",
       "c": 0,
       "why": "*a few friends* — несколько друзей у Тима есть."
      },
      {
       "t": "There's little bread. We need to go to the baker's.",
       "c": 1,
       "why": "*little bread* — хлеба мало, надо идти в булочную."
      },
      {
       "t": "Few people come to this shop. It's very expensive.",
       "c": 1,
       "why": "*Few people* — покупателей мало: магазин дорогой."
      },
      {
       "t": "We've got little time — the train leaves in five minutes!",
       "c": 1,
       "why": "*little time* — времени мало, поезд скоро уйдёт."
      }
     ],
     "retry": {
      "cols": [
       "Немного есть (хватает)",
       "Мало (почти нет)"
      ],
      "why": "*a few / a little* — немного есть, хватает. *few / little* без a — мало, почти нет.",
      "cards": [
       {
        "t": "I've got a few coins. I can buy a magazine.",
        "c": 0,
        "why": "*a few coins* — монеты есть, на журнал хватит."
       },
       {
        "t": "There's a little juice in the bottle — do you want some?",
        "c": 0,
        "why": "*a little juice* — сок есть, можно угостить."
       },
       {
        "t": "Kate has got a few nice dresses for the party.",
        "c": 0,
        "why": "*a few dresses* — несколько платьев у Кейт есть."
       },
       {
        "t": "There's little milk left. Can you buy some?",
        "c": 1,
        "why": "*little milk* — молока мало, надо купить."
       },
       {
        "t": "Few shops are open on Sunday evening.",
        "c": 1,
        "why": "*Few shops* — открытых магазинов мало."
       },
       {
        "t": "I've got little pocket money this week, so I can't buy it.",
        "c": 1,
        "why": "*little pocket money* — денег мало, купить не получится."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши a few, a little, few или little",
   "hint": "Можно посчитать (мн. ч.) — *a few / few*, нельзя — *a little / little*. Хватает — с a; мало, почти нет — без a.",
   "items": [
    {
     "q": "There are ___ apples in the bowl. Would you like one?",
     "answers": [
      "a few"
     ],
     "why": "Яблоки можно посчитать, и ими угощают — значит, они есть: *a few*.",
     "wrong": [
      {
       "a": [
        "a little"
       ],
       "why": "*a little* — с неисчисляемыми. Яблоки можно посчитать: *a few*."
      },
      {
       "a": [
        "few"
       ],
       "why": "*few* — «мало». А яблоками угощают — значит, они есть: *a few*."
      }
     ],
     "other": "Впиши a few, a little, few или little. Мн. ч. — few, неисчисляемое — little; хватает — с a, мало — без a.",
     "retry": {
      "q": "I've got ___ sweets in my bag. Do you want some?",
      "answers": [
       "a few"
      ],
      "why": "Конфеты можно посчитать, и ими угощают — значит, они есть: *a few*.",
      "wrong": [
       {
        "a": [
         "a little"
        ],
        "why": "*a little* — с неисчисляемыми. Конфеты можно посчитать: *a few*."
       },
       {
        "a": [
         "few"
        ],
        "why": "*few* — «мало». А конфетами угощают — значит, они есть: *a few*."
       }
      ],
      "other": "Впиши a few, a little, few или little. Мн. ч. — few, неисчисляемое — little; хватает — с a, мало — без a."
     }
    },
    {
     "q": "Add ___ salt to the soup. Just a bit!",
     "answers": [
      "a little"
     ],
     "why": "*salt* — неисчисляемое, «немного» — *a little*.",
     "wrong": [
      {
       "a": [
        "a few"
       ],
       "why": "*a few* — с тем, что можно посчитать. Соль — неисчисляемое: *a little*."
      },
      {
       "a": [
        "little"
       ],
       "why": "*little* без a — «мало». А здесь просят добавить немного: *a little*."
      }
     ],
     "other": "Впиши a few, a little, few или little. Мн. ч. — few, неисчисляемое — little; хватает — с a, мало — без a.",
     "retry": {
      "q": "Put ___ butter on the bread, please. Not too much!",
      "answers": [
       "a little"
      ],
      "why": "*butter* — неисчисляемое, «немного» — *a little*.",
      "wrong": [
       {
        "a": [
         "a few"
        ],
        "why": "*a few* — с тем, что можно посчитать. Масло — неисчисляемое: *a little*."
       },
       {
        "a": [
         "little"
        ],
        "why": "*little* без a — «мало». А здесь просят положить немного: *a little*."
       }
      ],
      "other": "Впиши a few, a little, few или little. Мн. ч. — few, неисчисляемое — little; хватает — с a, мало — без a."
     }
    },
    {
     "q": "Our village is very small. There are ___ shops, so we go shopping in the city.",
     "answers": [
      "few"
     ],
     "why": "Магазинов мало, поэтому ездим в город: *few* без a.",
     "wrong": [
      {
       "a": [
        "a few"
       ],
       "why": "*a few* — «несколько, хватает». Но за покупками ездят в город — значит, магазинов мало: *few*."
      },
      {
       "a": [
        "little",
        "a little"
       ],
       "why": "*little* — с неисчисляемыми. Магазины можно посчитать: *few*."
      }
     ],
     "other": "Впиши a few, a little, few или little. Мн. ч. — few, неисчисляемое — little; хватает — с a, мало — без a.",
     "retry": {
      "q": "It's late and the market is nearly empty. There are ___ people here now.",
      "answers": [
       "few"
      ],
      "why": "Рынок почти пустой — людей мало: *few* без a.",
      "wrong": [
       {
        "a": [
         "a few"
        ],
        "why": "*a few* — «несколько». Но рынок почти пустой — людей мало: *few*."
       },
       {
        "a": [
         "little",
         "a little"
        ],
        "why": "*little* — с неисчисляемыми. Людей можно посчитать: *few*."
       }
      ],
      "other": "Впиши a few, a little, few или little. Мн. ч. — few, неисчисляемое — little; хватает — с a, мало — без a."
     }
    },
    {
     "q": "We can't make pancakes — there's ___ flour in the cupboard.",
     "answers": [
      "little"
     ],
     "why": "Блины не испечь — муки мало: *little* без a.",
     "wrong": [
      {
       "a": [
        "a little"
       ],
       "why": "*a little* — «немного есть, хватает». А блины не получатся — муки мало: *little*."
      },
      {
       "a": [
        "few",
        "a few"
       ],
       "why": "*few* — с тем, что можно посчитать. Мука — неисчисляемое: *little*."
      }
     ],
     "other": "Впиши a few, a little, few или little. Мн. ч. — few, неисчисляемое — little; хватает — с a, мало — без a.",
     "retry": {
      "q": "I can't buy that game — I've got ___ money.",
      "answers": [
       "little"
      ],
      "why": "Игру не купить — денег мало: *little* без a.",
      "wrong": [
       {
        "a": [
         "a little"
        ],
        "why": "*a little* — «немного есть, хватает». А купить не получается — денег мало: *little*."
       },
       {
        "a": [
         "few",
         "a few"
        ],
        "why": "*few* — с тем, что можно посчитать. *money* — неисчисляемое: *little*."
       }
      ],
      "other": "Впиши a few, a little, few или little. Мн. ч. — few, неисчисляемое — little; хватает — с a, мало — без a."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Пикник",
   "say": "Выбери подходящее слово в каждой реплике.",
   "hint": "Можно посчитать (мн. ч.) — *a few / few*, нельзя — *a little / little*. Хватает — с a; мало, почти нет — без a.",
   "items": [
    {
     "names": [
      "Lucy",
      "Ben"
     ],
     "scene": "Люси и Бен на рынке: покупают всё для пикника.",
     "lines": [
      {
       "who": 0,
       "t": "Have we got everything for the picnic?"
      },
      {
       "who": 1,
       "t": "Almost. We've got ___ sandwiches — six, I think.",
       "opts": [
        {
         "t": "a few",
         "ok": true,
         "why": "Бутерброды можно посчитать, и они есть: *a few*."
        },
        {
         "t": "a little",
         "why": "*a little* — с неисчисляемыми. Бутерброды можно посчитать: *a few*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Good! And drinks?"
      },
      {
       "who": 1,
       "t": "There's ___ water — just one small bottle. We need more.",
       "opts": [
        {
         "t": "little",
         "ok": true,
         "why": "Одна маленькая бутылка, нужно ещё — воды мало: *little*."
        },
        {
         "t": "a little",
         "why": "*a little* — «немного, хватает». А воды не хватает, нужно ещё: *little*."
        },
        {
         "t": "few",
         "why": "*few* — с тем, что можно посчитать. Вода — неисчисляемое: *little*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK, let's buy some. And ___ bananas too.",
       "opts": [
        {
         "t": "a few",
         "ok": true,
         "why": "Бананы можно посчитать: *a few* bananas."
        },
        {
         "t": "a little",
         "why": "*a little* — с неисчисляемыми. Бананы можно посчитать: *a few*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Sure. I've got ___ money left — enough for bananas!",
       "opts": [
        {
         "t": "a little",
         "ok": true,
         "why": "Денег хватает (enough) — *a little*."
        },
        {
         "t": "little",
         "why": "*little* без a — «мало, не хватает». А денег хватает (enough): *a little*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great!"
      }
     ],
     "why": "Мн. ч. — *a few / few*, неисчисляемое — *a little / little*. Хватает — с a, мало — без a.",
     "retry": {
      "names": [
       "Kate",
       "Sam"
      ],
      "scene": "Кейт и Сэм хотят испечь торт на мамин день рождения.",
      "lines": [
       {
        "who": 0,
        "t": "Let's make a cake for Mum's birthday!"
       },
       {
        "who": 1,
        "t": "OK. We've got ___ eggs — three.",
        "opts": [
         {
          "t": "a few",
          "ok": true,
          "why": "Яйца можно посчитать, и они есть: *a few*."
         },
         {
          "t": "a little",
          "why": "*a little* — с неисчисляемыми. Яйца можно посчитать: *a few*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And butter?"
       },
       {
        "who": 1,
        "t": "Hmm, there's ___ butter. Only a tiny piece! We need to buy some.",
        "opts": [
         {
          "t": "little",
          "ok": true,
          "why": "Крошечный кусочек, надо купить — масла мало: *little*."
         },
         {
          "t": "a little",
          "why": "*a little* — «немного, хватает». А масла не хватает: *little*."
         },
         {
          "t": "few",
          "why": "*few* — с тем, что можно посчитать. Масло — неисчисляемое: *little*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And let's put ___ chocolate on top.",
        "opts": [
         {
          "t": "a little",
          "ok": true,
          "why": "*chocolate* здесь — неисчисляемое, немного: *a little*."
         },
         {
          "t": "a few",
          "why": "*a few* — с тем, что можно посчитать. Шоколад сверху — неисчисляемое: *a little*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Good idea! I've got ___ coins — we can go to the shop now.",
        "opts": [
         {
          "t": "a few",
          "ok": true,
          "why": "Монеты есть, в магазин идти можно: *a few*."
         },
         {
          "t": "few",
          "why": "*few* без a — «мало». А монет хватает на магазин: *a few*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Let's go!"
       }
      ],
      "why": "Мн. ч. — *a few / few*, неисчисляемое — *a little / little*. Хватает — с a, мало — без a."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши по-другому",
   "say": "Напиши всё предложение целиком.",
   "hint": "«Мало» — без a: *few / little*. «Немного» — с a: *a few / a little*. Мн. ч. — few, неисчисляемое — little.",
   "items": [
    {
     "src": "There are a few shops near my house.",
     "task": "Скажи, что магазинов мало.",
     "answers": [
      "There are few shops near my house."
     ],
     "why": "«Мало» — убираем a: *few* shops.",
     "wrong": [
      {
       "a": [
        "There are little shops near my house.",
        "There are a little shops near my house."
       ],
       "why": "Магазины можно посчитать: *few*, а не little."
      },
      {
       "a": [
        "There is few shops near my house."
       ],
       "why": "*shops* — мн. ч., оставляем *are*."
      }
     ],
     "other": "Убери a: There are few …",
     "retry": {
      "src": "There are a few people in the shop.",
      "task": "Скажи, что людей мало.",
      "answers": [
       "There are few people in the shop."
      ],
      "why": "«Мало» — убираем a: *few* people.",
      "wrong": [
       {
        "a": [
         "There are little people in the shop.",
         "There are a little people in the shop."
        ],
        "why": "Людей можно посчитать: *few*, а не little."
       },
       {
        "a": [
         "There is few people in the shop."
        ],
        "why": "*people* — мн. ч., оставляем *are*."
       }
      ],
      "other": "Убери a: There are few …"
     }
    },
    {
     "src": "We've got a little time before the film.",
     "task": "Скажи, что времени мало.",
     "answers": [
      "We've got little time before the film.",
      "We have got little time before the film."
     ],
     "why": "«Мало» — убираем a: *little* time.",
     "wrong": [
      {
       "a": [
        "We've got few time before the film.",
        "We have got few time before the film.",
        "We've got a few time before the film."
       ],
       "why": "*time* — неисчисляемое: *little*, а не few."
      }
     ],
     "other": "Убери a: We've got little …",
     "retry": {
      "src": "There's a little juice in the bottle.",
      "task": "Скажи, что сока мало.",
      "answers": [
       "There's little juice in the bottle.",
       "There is little juice in the bottle."
      ],
      "why": "«Мало» — убираем a: *little* juice.",
      "wrong": [
       {
        "a": [
         "There's few juice in the bottle.",
         "There is few juice in the bottle.",
         "There's a few juice in the bottle."
        ],
        "why": "*juice* — неисчисляемое: *little*, а не few."
       }
      ],
      "other": "Убери a: There's little …"
     }
    },
    {
     "src": "I've got some coins.",
     "task": "Скажи «несколько монет» — замени some на a few или a little.",
     "answers": [
      "I've got a few coins.",
      "I have got a few coins."
     ],
     "why": "Монеты можно посчитать — *a few* coins.",
     "wrong": [
      {
       "a": [
        "I've got a little coins.",
        "I have got a little coins."
       ],
       "why": "Монеты можно посчитать: *a few*, а не a little."
      },
      {
       "a": [
        "I've got few coins.",
        "I have got few coins."
       ],
       "why": "Без a — «мало». А нужно «несколько»: *a few*."
      }
     ],
     "other": "I've got a few …",
     "retry": {
      "src": "Can I have some milk, please?",
      "task": "Попроси «немного молока» — замени some на a few или a little.",
      "answers": [
       "Can I have a little milk, please?"
      ],
      "why": "Молоко — неисчисляемое: *a little* milk.",
      "wrong": [
       {
        "a": [
         "Can I have a few milk, please?"
        ],
        "why": "Молоко нельзя посчитать: *a little*, а не a few."
       },
       {
        "a": [
         "Can I have little milk, please?"
        ],
        "why": "Без a — «мало». А просим «немного»: *a little*."
       }
      ],
      "other": "Can I have a little …"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Чего мало?",
   "hint": "«Мало» — *few / little* без a. *a few / a little* — «несколько / немного».",
   "items": [
    {
     "task": "Нажми на все слова, которые значат «мало».",
     "text": "Our village has got few shops, but there are a few nice cafés. I've got a little money, so let's have a drink. We have little time, though!",
     "ok": [
      4,
      25
     ],
     "notes": {
      "10": "*a few* — «несколько», а не «мало».",
      "9": "*a few* вместе значит «несколько», а не «мало».",
      "16": "*a little* — «немного», а не «мало».",
      "15": "*a little* вместе значит «немного», а не «мало»."
     },
     "why": "«Мало» — без a: *few shops*, *little time*. *a few cafés*, *a little money* — немного есть.",
     "retry": {
      "task": "Нажми на все слова, которые значат «мало».",
      "text": "There is little milk in the fridge and few eggs. But we've got a few apples and a little cheese. Let's go to the shop!",
      "ok": [
       2,
       8
      ],
      "notes": {
       "14": "*a few* — «несколько», а не «мало».",
       "13": "*a few* вместе значит «несколько», а не «мало».",
       "18": "*a little* — «немного», а не «мало».",
       "17": "*a little* вместе значит «немного», а не «мало»."
      },
      "why": "«Мало» — без a: *little milk*, *few eggs*. *a few apples*, *a little cheese* — немного есть."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Проверь две вещи: подходит ли слово (few — мн. ч., little — неисчисляемое) и смысл (с a — хватает, без a — мало).",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "There are a few biscuits in the box.",
       "ok": true,
       "why": "Всё верно: biscuits — мн. ч., *a few*.",
       "brief": "Мн. ч. — a few."
      },
      {
       "s": "Can I have a few milk, please?",
       "ok": false,
       "why": "*milk* — неисчисляемое: Can I have *a little* milk, please?",
       "brief": "Неисчисляемое — a little."
      },
      {
       "s": "We've got little time — let's take a taxi!",
       "ok": true,
       "why": "Всё верно: времени мало, поэтому такси — *little*.",
       "brief": "Мало — little без a."
      },
      {
       "s": "I've got a little coins in my pocket.",
       "ok": false,
       "why": "*coins* — мн. ч.: I've got *a few* coins.",
       "brief": "Мн. ч. — a few."
      },
      {
       "s": "Don't worry, I've got little money — I can pay.",
       "ok": false,
       "why": "Денег хватает, я заплачу — *a little* money. Без a — «мало».",
       "brief": "Хватает — a little."
      }
     ],
     "why": "Проверь слово (few — мн. ч., little — неисчисляемое) и смысл (с a — хватает, без a — мало).",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Put a little sugar in the cake.",
        "ok": true,
        "why": "Всё верно: sugar — неисчисляемое, *a little*.",
        "brief": "Неисчисляемое — a little."
       },
       {
        "s": "There are a little shops in my street.",
        "ok": false,
        "why": "*shops* — мн. ч.: There are *a few* shops.",
        "brief": "Мн. ч. — a few."
       },
       {
        "s": "Few people know about this shop. It's a secret!",
        "ok": true,
        "why": "Всё верно: о магазине знают мало людей — *few*.",
        "brief": "Мало — few без a."
       },
       {
        "s": "I need a few bread for the sandwiches.",
        "ok": false,
        "why": "*bread* — неисчисляемое: I need *a little* bread.",
        "brief": "Неисчисляемое — a little."
       },
       {
        "s": "Great, there's little juice — we can all have some!",
        "ok": false,
        "why": "Сока хватит всем — *a little* juice. Без a — «мало».",
        "brief": "Хватает — a little."
       }
      ],
      "why": "Проверь слово (few — мн. ч., little — неисчисляемое) и смысл (с a — хватает, без a — мало)."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и напиши, как правильно.",
   "hint": "Можно посчитать (мн. ч.) — *a few / few*, нельзя — *a little / little*. Хватает — с a; мало, почти нет — без a.",
   "items": [
    {
     "s": "There are a little oranges in the fridge.",
     "bad": 3,
     "fix": [
      "few"
     ],
     "why": "*oranges* — мн. ч.: There are a *few* oranges.",
     "wrong": [
      {
       "a": [
        "many",
        "much"
       ],
       "why": "*a many / a much* не говорят. «Несколько» + мн. ч. — *a few*."
      }
     ],
     "pick": {
      "2": "*a* на месте. Ошибка в следующем слове."
     },
     "retry": {
      "s": "I've got a little friends in this town.",
      "bad": 3,
      "fix": [
       "few"
      ],
      "why": "*friends* — мн. ч.: I've got a *few* friends.",
      "wrong": [
       {
        "a": [
         "many",
         "much"
        ],
        "why": "*a many / a much* не говорят. «Несколько» + мн. ч. — *a few*."
       }
      ],
      "pick": {
       "2": "*a* на месте. Ошибка в следующем слове."
      }
     }
    },
    {
     "s": "Can you put a few honey in my tea?",
     "bad": 4,
     "fix": [
      "little"
     ],
     "why": "*honey* — неисчисляемое: a *little* honey.",
     "wrong": [
      {
       "a": [
        "many",
        "lot"
       ],
       "why": "Нужно «немного» мёда, а мёд — неисчисляемое: a *little*."
      }
     ],
     "pick": {
      "3": "*a* на месте. Ошибка в следующем слове."
     },
     "retry": {
      "s": "Let's add a few salt to the pasta.",
      "bad": 3,
      "fix": [
       "little"
      ],
      "why": "*salt* — неисчисляемое: a *little* salt.",
      "wrong": [
       {
        "a": [
         "many",
         "lot"
        ],
        "why": "Нужно «немного» соли, а соль — неисчисляемое: a *little*."
       }
      ],
      "pick": {
       "2": "*a* на месте. Ошибка в следующем слове."
      }
     }
    },
    {
     "s": "Good news! I've got little money, so I can buy you an ice cream.",
     "bad": 4,
     "fix": [
      "a little"
     ],
     "why": "Денег хватает на мороженое — *a little* money. Без a — «мало».",
     "wrong": [
      {
       "a": [
        "a few",
        "few"
       ],
       "why": "*money* — неисчисляемое: *a little*, а не few."
      }
     ],
     "retry": {
      "s": "Don't worry, there are few chairs — everyone can sit down.",
      "bad": 4,
      "fix": [
       "a few"
      ],
      "why": "Стульев хватает всем — *a few* chairs. Без a — «мало».",
      "wrong": [
       {
        "a": [
         "a little",
         "little"
        ],
        "why": "Стулья можно посчитать: *a few*, а не little."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "С a — «немного, несколько». Без a — «мало».",
   "items": [
    {
     "q": "Где «мало», а не «немного»?",
     "cards": [
      {
       "t": "few cafés",
       "ok": true,
       "why": "*few* без a — «мало кафе». Остальные — «немного / несколько»: там есть a."
      },
      {
       "t": "a few cakes",
       "why": "*a few* — «несколько пирожных»."
      },
      {
       "t": "a little tea",
       "why": "*a little* — «немного чая»."
      },
      {
       "t": "a few T-shirts",
       "why": "*a few* — «несколько футболок»."
      },
      {
       "t": "a little money",
       "why": "*a little* — «немного денег»."
      }
     ],
     "why": "Лишнее — *few cafés*: без a это «мало». Остальные с a — «немного, несколько».",
     "retry": {
      "q": "Где «мало», а не «немного»?",
      "cards": [
       {
        "t": "little time",
        "ok": true,
        "why": "*little* без a — «мало времени». Остальные — «немного / несколько»: там есть a."
       },
       {
        "t": "a little cheese",
        "why": "*a little* — «немного сыра»."
       },
       {
        "t": "a few eggs",
        "why": "*a few* — «несколько яиц»."
       },
       {
        "t": "a few coins",
        "why": "*a few* — «несколько монет»."
       },
       {
        "t": "a little juice",
        "why": "*a little* — «немного сока»."
       }
      ],
      "why": "Лишнее — *little time*: без a это «мало». Остальные с a — «немного, несколько»."
     }
    }
   ]
  }
 ]
};
