/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-present-perfect-uses",
 "grade": 8,
 "group": "10+",
 "module": "Module 2 · Food & Shopping",
 "topic": "Present Perfect",
 "title": "Present Perfect: I've lost my key, I've just eaten, three apples today",
 "memo": {
  "rule": "Present Perfect — о действии в прошлом, которое *важно сейчас*: виден результат, оно {p:только что} случилось или период ещё {p:не закончился}.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "*результат сейчас*",
     "I{b:'ve} lost my key. I can't open the door.\nЯ потерял ключ. Не могу открыть дверь."
    ],
    [
     "*только что*:\n{p:just}",
     "Dad {b:has} {p:just} cooked dinner.\nПапа только что приготовил ужин."
    ],
    [
     "*период не закончился*:\n{p:today, this week, so far}",
     "I{b:'ve} eaten three apples {p:today}.\nЯ сегодня съел три яблока."
    ]
   ]
  },
  "tables": [
   {
    "title": "Где стоит just",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{g:Так}",
      "have / has + {p:just} + третья форма\nWe've {p:just} ordered pizza.\nМы только что заказали пиццу."
     ],
     [
      "{r:Не так}",
      "We've ordered just pizza.\nWe just have ordered pizza."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I have finished just my homework.",
    "good": "I have just finished my homework.",
    "why": "«Только что» — just между have и третьей формой. А finished just my homework значит «доделал только домашку»."
   },
   {
    "bad": "She just has left.",
    "good": "She has just left.",
    "why": "Сначала has, потом just."
   },
   {
    "bad": "Look! Lucy cuts her hair.",
    "good": "Look! Lucy has cut her hair.",
    "why": "Видим результат сейчас — Present Perfect."
   }
  ],
  "remember": "Виден результат сейчас, «только что» (just) или период ещё идёт (today, this week, so far) — ставь *have / has + третья форма*.",
  "note": "today, this week, this morning — с Present Perfect, только пока они *не закончились*. so far — «пока что, на данный момент».",
  "examples": [
   {
    "en": "Lucy has cut her hair. It's very short now.",
    "ru": "Люси подстриглась. Теперь у неё короткие волосы."
   },
   {
    "en": "We've just come back from the supermarket.",
    "ru": "Мы только что вернулись из супермаркета."
   },
   {
    "en": "I've had three cups of tea today.",
    "ru": "Я сегодня выпил три чашки чая."
   },
   {
    "en": "So far we've sold forty cupcakes.",
    "ru": "Пока что мы продали сорок кексов."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Зачем здесь Present Perfect?",
   "say": "Разложи предложения по значению.",
   "hint": "Результат виден сейчас; just — только что; today, this week, so far — период ещё не закончился.",
   "items": [
    {
     "cols": [
      "*результат сейчас*",
      "*только что*",
      "*период не закончился*"
     ],
     "why": "Результат — видно сейчас; just — только что; today, this week, so far — период ещё идёт.",
     "cards": [
      {
       "t": "I've lost my bag. I can't find it anywhere.",
       "c": 0,
       "why": "Сумки нет сейчас — это результат."
      },
      {
       "t": "Someone has eaten my sandwich! The plate is empty.",
       "c": 0,
       "why": "Тарелка пустая сейчас — результат."
      },
      {
       "t": "The shop has just opened.",
       "c": 1,
       "why": "*just* — только что."
      },
      {
       "t": "Mum has just phoned.",
       "c": 1,
       "why": "*just* — только что."
      },
      {
       "t": "I've drunk four glasses of water today.",
       "c": 2,
       "why": "*today* — день ещё не закончился."
      },
      {
       "t": "So far we've sold twenty cakes.",
       "c": 2,
       "why": "*so far* — «пока что», продажа ещё идёт."
      }
     ],
     "retry": {
      "cols": [
       "*результат сейчас*",
       "*только что*",
       "*период не закончился*"
      ],
      "why": "Результат — видно сейчас; just — только что; today, this week, so far — период ещё идёт.",
      "cards": [
       {
        "t": "Dad has painted the kitchen. It looks great!",
        "c": 0,
        "why": "Кухня выглядит по-новому сейчас — результат."
       },
       {
        "t": "Oh no! I've broken a glass.",
        "c": 0,
        "why": "Стакан разбит сейчас — результат."
       },
       {
        "t": "The guests have just arrived.",
        "c": 1,
        "why": "*just* — только что."
       },
       {
        "t": "I've just finished my lunch.",
        "c": 1,
        "why": "*just* — только что."
       },
       {
        "t": "We've had two tests this week.",
        "c": 2,
        "why": "*this week* — неделя ещё не закончилась."
       },
       {
        "t": "This morning I've cooked breakfast and washed the dishes.",
        "c": 2,
        "why": "*this morning* — утро ещё идёт."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Только что: вставь just",
   "say": "Впиши have/has, just и третью форму глагола из скобок.",
   "hint": "have / has + *just* + третья форма: She *has just finished*.",
   "items": [
    {
     "q": "I'm not hungry. I ___ (just / finish) my lunch.",
     "answers": [
      "have just finished",
      "'ve just finished"
     ],
     "why": "I → have; just стоит между have и третьей формой: *have just finished*.",
     "wrong": [
      {
       "a": [
        "have finished just",
        "just have finished"
       ],
       "why": "just стоит между have и третьей формой: *have just finished*."
      },
      {
       "a": [
        "has just finished"
       ],
       "why": "С I — *have*."
      },
      {
       "a": [
        "have just finish"
       ],
       "why": "После have — третья форма: *finished*."
      }
     ],
     "other": "Нужно: have + just + finished.",
     "retry": {
      "q": "Let's eat! Dad ___ (just / cook) some pasta.",
      "answers": [
       "has just cooked",
       "'s just cooked"
      ],
      "why": "Dad = he → has; just — между has и третьей формой: *has just cooked*.",
      "wrong": [
       {
        "a": [
         "has cooked just",
         "just has cooked"
        ],
        "why": "just стоит между has и третьей формой: *has just cooked*."
       },
       {
        "a": [
         "have just cooked"
        ],
        "why": "Папа — это he → *has*."
       },
       {
        "a": [
         "has just cook"
        ],
        "why": "После has — третья форма: *cooked*."
       }
      ],
      "other": "Нужно: has + just + cooked."
     }
    },
    {
     "q": "Hurry up! The film ___ (just / start).",
     "answers": [
      "has just started",
      "'s just started"
     ],
     "why": "The film = it → has; *has just started*.",
     "wrong": [
      {
       "a": [
        "has started just",
        "just has started"
       ],
       "why": "just стоит между has и третьей формой: *has just started*."
      },
      {
       "a": [
        "have just started"
       ],
       "why": "Фильм — это it → *has*."
      },
      {
       "a": [
        "has just start"
       ],
       "why": "После has — третья форма: *started*."
      }
     ],
     "other": "Нужно: has + just + started.",
     "retry": {
      "q": "Come in! We ___ (just / open) a new box of chocolates.",
      "answers": [
       "have just opened",
       "'ve just opened"
      ],
      "why": "We → have; *have just opened*.",
      "wrong": [
       {
        "a": [
         "have opened just",
         "just have opened"
        ],
        "why": "just стоит между have и третьей формой: *have just opened*."
       },
       {
        "a": [
         "has just opened"
        ],
        "why": "С we — *have*."
       },
       {
        "a": [
         "have just open"
        ],
        "why": "После have — третья форма: *opened*."
       }
      ],
      "other": "Нужно: have + just + opened."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что видно сейчас?",
   "say": "Соедини действие и его результат.",
   "hint": "Present Perfect здесь объясняет, почему сейчас всё так.",
   "items": [
    {
     "pairs": [
      {
       "l": "I've lost my key.",
       "r": "I can't open the door.",
       "why": "Ключа нет — дверь не открыть."
      },
      {
       "l": "We've eaten all the biscuits.",
       "r": "The box is empty.",
       "why": "Печенье съели — коробка пустая."
      },
      {
       "l": "Lucy has cut her hair.",
       "r": "It's short now.",
       "why": "Подстриглась — волосы короткие."
      },
      {
       "l": "The shop has closed.",
       "r": "We can't buy any bread.",
       "why": "Магазин закрылся — хлеб не купить."
      },
      {
       "l": "Dad has washed the car.",
       "r": "It's clean and shiny.",
       "why": "Машину помыли — она чистая."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I've spent all my pocket money.",
        "r": "I can't buy a ticket.",
        "why": "Денег нет — билет не купить."
       },
       {
        "l": "Mum has baked a pie.",
        "r": "The kitchen smells great.",
        "why": "Испекла пирог — на кухне вкусно пахнет."
       },
       {
        "l": "Tom has broken his leg.",
        "r": "He can't play football.",
        "why": "Сломал ногу — не может играть."
       },
       {
        "l": "It has rained.",
        "r": "The streets are wet.",
        "why": "Прошёл дождь — улицы мокрые."
       },
       {
        "l": "We've cleaned the house.",
        "r": "Everything looks tidy.",
        "why": "Убрались — всё аккуратно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Что случилось на кухне?",
   "hint": "Результат сейчас и «только что» — Present Perfect. just — между have/has и третьей формой.",
   "items": [
    {
     "names": [
      "Ben",
      "Mum"
     ],
     "scene": "Мама приходит домой и видит беспорядок на кухне.",
     "lines": [
      {
       "who": 1,
       "t": "Ben, what's that smell?"
      },
      {
       "who": 0,
       "t": "Sorry, Mum! I ___ the toast.",
       "opts": [
        {
         "t": "have burnt",
         "ok": true,
         "why": "Результат виден (и слышен по запаху) сейчас → Present Perfect: *I have burnt the toast*."
        },
        {
         "t": "burn",
         "why": "Это не привычка, а результат, который виден сейчас → *have burnt*."
        },
        {
         "t": "has burnt",
         "why": "С I — *have*: I have burnt."
        }
       ]
      },
      {
       "who": 1,
       "t": "And why is the floor wet?"
      },
      {
       "who": 0,
       "t": "I ___ a glass of milk. But I'm cleaning it up!",
       "opts": [
        {
         "t": "have just dropped",
         "ok": true,
         "why": "Только что уронил, пол мокрый сейчас → *have just dropped*."
        },
        {
         "t": "have dropped just",
         "why": "just стоит между have и третьей формой: *have just dropped*."
        },
        {
         "t": "just have dropped",
         "why": "Сначала have, потом just: *have just dropped*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh, Ben! That's the third glass you ___ today!",
       "opts": [
        {
         "t": "have broken",
         "ok": true,
         "why": "*today* — день ещё не закончился → Present Perfect: *you have broken*."
        },
        {
         "t": "break",
         "why": "Стаканы уже разбиты, а день ещё идёт → Present Perfect: *you have broken*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Sorry! I'll be more careful, I promise!"
      }
     ],
     "why": "have burnt — результат сейчас; have just dropped — только что; today — день ещё идёт.",
     "retry": {
      "names": [
       "Ben",
       "Mum"
      ],
      "scene": "Бен и мама после похода по магазинам.",
      "lines": [
       {
        "who": 0,
        "t": "Mum, where's my new jacket?"
       },
       {
        "who": 1,
        "t": "Don't worry. I ___ it in your wardrobe.",
        "opts": [
         {
          "t": "have put",
          "ok": true,
          "why": "Результат сейчас: куртка в шкафу → *have put*."
         },
         {
          "t": "has put",
          "why": "С I — *have*: I have put."
         }
        ]
       },
       {
        "who": 0,
        "t": "Thanks! Can we have lunch? I'm starving."
       },
       {
        "who": 1,
        "t": "Yes, Dad ___ some soup.",
        "opts": [
         {
          "t": "has just made",
          "ok": true,
          "why": "Только что сварил → *has just made*."
         },
         {
          "t": "has made just",
          "why": "just стоит между has и третьей формой: *has just made*."
         },
         {
          "t": "just has made",
          "why": "Сначала has, потом just: *has just made*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! I ___ three shops this morning and I'm so tired!",
        "opts": [
         {
          "t": "have visited",
          "ok": true,
          "why": "*this morning* — утро ещё не закончилось → *have visited*."
         },
         {
          "t": "has visited",
          "why": "С I — *have*: I have visited."
         }
        ]
       }
      ],
      "why": "have put — результат сейчас; has just made — только что; this morning — утро ещё идёт."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильное предложение",
   "hint": "just — между have/has и третьей формой. С he/she/it — has.",
   "items": [
    {
     "q": "Пицца только что приехала!",
     "opts": [
      {
       "t": "The pizza has just arrived!",
       "ok": true,
       "why": "Только что → has + just + arrived."
      },
      {
       "t": "The pizza has arrived just!",
       "why": "just стоит между has и третьей формой: *has just arrived*."
      },
      {
       "t": "The pizza just has arrived!",
       "why": "Сначала has, потом just: *has just arrived*."
      }
     ],
     "retry": {
      "q": "Мы только что заказали десерт.",
      "opts": [
       {
        "t": "We have just ordered dessert.",
        "ok": true,
        "why": "Только что → have + just + ordered."
       },
       {
        "t": "We have ordered just dessert.",
        "why": "Так получится «заказали только десерт». «Только что» — *have just ordered*."
       },
       {
        "t": "We just have ordered dessert.",
        "why": "Сначала have, потом just: *have just ordered*."
       }
      ]
     }
    },
    {
     "q": "Я сегодня (день ещё не кончился) выпил три стакана сока.",
     "opts": [
      {
       "t": "I've drunk three glasses of juice today.",
       "ok": true,
       "why": "*today* — день ещё идёт → Present Perfect: *I've drunk*."
      },
      {
       "t": "I drink three glasses of juice today.",
       "why": "Действие уже было, а день ещё не закончился → Present Perfect: *I've drunk*."
      },
      {
       "t": "I've drink three glasses of juice today.",
       "why": "После have — третья форма: *drunk*."
      }
     ],
     "retry": {
      "q": "На этой неделе (она ещё не кончилась) мы были в кафе дважды.",
      "opts": [
       {
        "t": "We've been to the café twice this week.",
        "ok": true,
        "why": "*this week* — неделя ещё идёт → Present Perfect: *We've been*."
       },
       {
        "t": "We go to the café twice this week.",
        "why": "Действие уже было, а неделя ещё не закончилась → Present Perfect: *We've been*."
       },
       {
        "t": "We've be to the café twice this week.",
        "why": "После have — третья форма: *been*."
       }
      ]
     }
    },
    {
     "q": "Смотри! Мама купила новую сковородку (вот она).",
     "opts": [
      {
       "t": "Look! Mum has bought a new frying pan.",
       "ok": true,
       "why": "Результат виден сейчас → *has bought*."
      },
      {
       "t": "Look! Mum buys a new frying pan.",
       "why": "buys — «покупает обычно». А покупка уже сделана, результат перед глазами → *has bought*."
      },
      {
       "t": "Look! Mum have bought a new frying pan.",
       "why": "Mum = she → *has*."
      }
     ],
     "retry": {
      "q": "Ой! Я пролил сок (вот лужа).",
      "opts": [
       {
        "t": "Oops! I've spilt the juice.",
        "ok": true,
        "why": "Результат виден сейчас → *I've spilt*."
       },
       {
        "t": "Oops! I spill the juice.",
        "why": "spill — «проливаю обычно». А лужа уже есть, результат сейчас → *I've spilt*."
       },
       {
        "t": "Oops! I has spilt the juice.",
        "why": "С I — *have*: I've spilt."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Слова-подсказки",
   "hint": "just — «только что»; today, this week, so far — период ещё не закончился.",
   "items": [
    {
     "task": "Нажми на все слова-подсказки Present Perfect: just, today, this week, so far (в «this week» и «so far» — на оба слова).",
     "text": "Mum has just come back from the market. This week she has made three apple pies. So far we have eaten two of them! Today she has baked some biscuits too.",
     "ok": [
      2,
      8,
      9,
      16,
      17,
      24
     ],
     "notes": {
      "30": "*too* — «тоже», это не подсказка времени.",
      "1": "*has* — часть самого Present Perfect, а не слово-подсказка.",
      "7": "*market* — «рынок», не слово времени."
     },
     "why": "just — только что; This week, So far, Today — период ещё не закончился.",
     "retry": {
      "task": "Нажми на все слова-подсказки Present Perfect: just, today, this week, so far (в «this week» и «so far» — на оба слова).",
      "text": "I have just finished my project. Today I have written three pages. So far my teacher has checked two of them. This week our class has visited two museums.",
      "ok": [
       2,
       6,
       12,
       13,
       21,
       22
      ],
      "notes": {
       "16": "*has* — часть самого Present Perfect, а не слово-подсказка.",
       "18": "*two* — число, не слово времени.",
       "10": "*three* — число, не слово времени."
      },
      "why": "just — только что; Today, So far, This week — период ещё не закончился."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "После have / has — третья форма (played, watched). he / she / it — has.",
   "items": [
    {
     "s": "This week Tom has play football three times.",
     "bad": 4,
     "fix": [
      "played"
     ],
     "why": "После has — третья форма: *played*.",
     "wrong": [
      {
       "a": [
        "plays",
        "plaied"
       ],
       "why": "После has — третья форма; перед y гласная → *played*."
      }
     ],
     "pick": {
      "3": "*has* — верно: Tom = he."
     },
     "retry": {
      "s": "I have watch two films today.",
      "bad": 2,
      "fix": [
       "watched"
      ],
      "why": "После have — третья форма: *watched*.",
      "wrong": [
       {
        "a": [
         "watches",
         "watchd"
        ],
        "why": "После have — третья форма: *watched*."
       }
      ],
      "pick": {
       "1": "*have* — верно: с I — have."
      }
     }
    },
    {
     "s": "Look! The baker have just taken the bread out of the oven.",
     "bad": 3,
     "fix": [
      "has"
     ],
     "why": "The baker = he → *has*.",
     "wrong": [
      {
       "a": [
        "is",
        "had"
       ],
       "why": "Только что, результат сейчас → Present Perfect: *has just taken*."
      }
     ],
     "pick": {
      "4": "*just* — верно: стоит между has и третьей формой."
     },
     "retry": {
      "s": "Our neighbours has just moved to a new flat.",
      "bad": 2,
      "fix": [
       "have"
      ],
      "why": "Our neighbours = they → *have*.",
      "wrong": [
       {
        "a": [
         "are",
         "had"
        ],
        "why": "Только что → Present Perfect: *have just moved*."
       }
      ],
      "pick": {
       "3": "*just* — верно: стоит между have и третьей формой."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "just — между have/has и третьей формой. Результат сейчас, just, today / this week / so far — Present Perfect.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "Present Perfect: результат сейчас, только что (just), период не закончился (today, this week, so far).",
     "rows": [
      {
       "s": "Kate has just phoned.",
       "ok": true,
       "why": "has + just + третья форма. Всё верно.",
       "brief": "has just phoned."
      },
      {
       "s": "I have tidied just my room.",
       "ok": false,
       "why": "«Только что» — *I have just tidied my room.*",
       "brief": "Нужно have just tidied."
      },
      {
       "s": "We've had two maths lessons today.",
       "ok": true,
       "why": "*today* — день ещё идёт → Present Perfect. Всё верно.",
       "brief": "today → Present Perfect."
      },
      {
       "s": "So far Sam has saved £20.",
       "ok": true,
       "why": "*so far* — «пока что» → Present Perfect. Всё верно.",
       "brief": "so far → Present Perfect."
      },
      {
       "s": "Oh no! I lose my phone.",
       "ok": false,
       "why": "Телефона нет сейчас — результат → *I've lost my phone.*",
       "brief": "Нужно I've lost."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "Present Perfect: результат сейчас, только что (just), период не закончился (today, this week, so far).",
      "rows": [
       {
        "s": "The train has just left.",
        "ok": true,
        "why": "has + just + третья форма. Всё верно.",
        "brief": "has just left."
       },
       {
        "s": "Ann just has bought some bread.",
        "ok": false,
        "why": "Сначала has, потом just: *Ann has just bought some bread.*",
        "brief": "Нужно has just bought."
       },
       {
        "s": "I've read two books this week.",
        "ok": true,
        "why": "*this week* — неделя ещё идёт → Present Perfect. Всё верно.",
        "brief": "this week → Present Perfect."
       },
       {
        "s": "Look! Someone opens the window.",
        "ok": false,
        "why": "Окно открыто сейчас — результат → *Someone has opened the window.*",
        "brief": "Нужно has opened."
       },
       {
        "s": "So far we've visited four countries.",
        "ok": true,
        "why": "*so far* — «пока что» → Present Perfect. Всё верно.",
        "brief": "so far → Present Perfect."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку.",
   "hint": "Подлежащее + have/has + *just* + третья форма + остальное.",
   "items": [
    {
     "ru": "Мы только что вернулись из супермаркета.",
     "words": [
      "We",
      "have",
      "just",
      "returned",
      "from",
      "the",
      "supermarket"
     ],
     "answer": "We have just returned from the supermarket.",
     "why": "have + just + третья форма.",
     "wrong": [
      {
       "a": "We have returned just from the supermarket",
       "why": "just стоит между have и третьей формой."
      },
      {
       "a": "We just have returned from the supermarket",
       "why": "Сначала have, потом just."
      }
     ],
     "other": "Начни с We have just …",
     "retry": {
      "ru": "Моя сестра только что помыла посуду.",
      "words": [
       "My",
       "sister",
       "has",
       "just",
       "washed",
       "the",
       "dishes"
      ],
      "answer": "My sister has just washed the dishes.",
      "why": "has + just + третья форма.",
      "wrong": [
       {
        "a": "My sister has washed just the dishes",
        "why": "just стоит между has и третьей формой."
       },
       {
        "a": "My sister just has washed the dishes",
        "why": "Сначала has, потом just."
       }
      ],
      "other": "Начни с My sister has just …"
     }
    },
    {
     "ru": "На этой неделе я посмотрел три фильма.",
     "words": [
      "I",
      "have",
      "watched",
      "three",
      "films",
      "this",
      "week"
     ],
     "answer": "I have watched three films this week.",
     "alt": [
      "This week I have watched three films."
     ],
     "why": "this week — неделя ещё идёт → have watched.",
     "other": "Начни с I have watched …",
     "retry": {
      "ru": "Сегодня мы испекли два торта.",
      "words": [
       "We",
       "have",
       "baked",
       "two",
       "cakes",
       "today"
      ],
      "answer": "We have baked two cakes today.",
      "alt": [
       "Today we have baked two cakes."
      ],
      "why": "today — день ещё идёт → have baked.",
      "other": "Начни с We have baked …"
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Это случилось только что",
   "say": "Перепиши в Present Perfect со словом just. Сокращения тоже засчитаем.",
   "hint": "have / has + just + третья форма. he / she / it → has.",
   "items": [
    {
     "src": "The guests arrive. (just)",
     "task": "Скажи, что это только что случилось.",
     "answers": [
      "The guests have just arrived."
     ],
     "why": "The guests = they → *have just arrived*.",
     "wrong": [
      {
       "a": [
        "The guests has just arrived."
       ],
       "why": "Гостей много (they) → *have*."
      },
      {
       "a": [
        "The guests have arrived just.",
        "The guests just have arrived."
       ],
       "why": "just — между have и третьей формой: *have just arrived*."
      },
      {
       "a": [
        "The guests just arrive."
       ],
       "why": "Нужен Present Perfect: *have just arrived*."
      }
     ],
     "other": "Нужно: The guests have just arrived.",
     "retry": {
      "src": "The shop opens. (just)",
      "task": "Скажи, что это только что случилось.",
      "answers": [
       "The shop has just opened.",
       "The shop's just opened."
      ],
      "why": "The shop = it → *has just opened*.",
      "wrong": [
       {
        "a": [
         "The shop have just opened."
        ],
        "why": "Магазин — это it → *has*."
       },
       {
        "a": [
         "The shop has opened just.",
         "The shop just has opened."
        ],
        "why": "just — между has и третьей формой: *has just opened*."
       },
       {
        "a": [
         "The shop just opens."
        ],
        "why": "Нужен Present Perfect: *has just opened*."
       }
      ],
      "other": "Нужно: The shop has just opened."
     }
    },
    {
     "src": "I clean my bike. (just)",
     "task": "Скажи, что это только что случилось.",
     "answers": [
      "I have just cleaned my bike.",
      "I've just cleaned my bike."
     ],
     "why": "I → *have just cleaned*.",
     "wrong": [
      {
       "a": [
        "I has just cleaned my bike."
       ],
       "why": "С I — *have*."
      },
      {
       "a": [
        "I have cleaned just my bike.",
        "I just have cleaned my bike."
       ],
       "why": "just — между have и третьей формой: *have just cleaned*."
      },
      {
       "a": [
        "I just clean my bike."
       ],
       "why": "Нужен Present Perfect: *have just cleaned*."
      }
     ],
     "other": "Нужно: I have just cleaned my bike.",
     "retry": {
      "src": "Mum phones Grandma. (just)",
      "task": "Скажи, что это только что случилось.",
      "answers": [
       "Mum has just phoned Grandma.",
       "Mum's just phoned Grandma."
      ],
      "why": "Mum = she → *has just phoned*.",
      "wrong": [
       {
        "a": [
         "Mum have just phoned Grandma."
        ],
        "why": "Мама — это she → *has*."
       },
       {
        "a": [
         "Mum has phoned just Grandma.",
         "Mum just has phoned Grandma."
        ],
        "why": "just — между has и третьей формой: *has just phoned*."
       },
       {
        "a": [
         "Mum just phones Grandma."
        ],
        "why": "Нужен Present Perfect: *has just phoned*."
       }
      ],
      "other": "Нужно: Mum has just phoned Grandma."
     }
    }
   ]
  }
 ]
};
