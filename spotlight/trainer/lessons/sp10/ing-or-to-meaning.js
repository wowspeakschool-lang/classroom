/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-ing-or-to-meaning",
 "grade": 10,
 "group": "10+",
 "module": "Module 2 · Living & Spending",
 "topic": "Infinitive vs -ing (difference in meaning)",
 "title": "remember to buy / remember buying: remember, forget, stop, regret",
 "memo": {
  "rule": "После *remember, forget, stop, regret* можно поставить и {b:to V}, и {o:V-ing} — но смысл будет разный.",
  "table": {
   "head": [
    "",
    "+ to V",
    "+ V-ing"
   ],
   "rows": [
    [
     "*remember*",
     "*не забыть сделать*\nRemember {b:to buy} milk.\nНе забудь купить молоко.",
     "*помнить, как делал*\nI remember {o:meeting} her.\nЯ помню, как мы познакомились."
    ],
    [
     "*forget*",
     "*забыть сделать*\nI forgot {b:to call} Gran.\nЯ забыл позвонить бабушке.",
     "*забыть, как делал*\nI'll never forget {o:seeing} the sea.\nНикогда не забуду, как увидел море."
    ],
    [
     "*stop*",
     "*остановиться, чтобы*\nWe stopped {b:to buy} a drink.\nМы остановились купить попить.",
     "*прекратить*\nStop {o:spending} money on sweets!\nХватит тратить деньги на сладости!"
    ],
    [
     "*regret*",
     "*с сожалением сообщить*\nWe regret {b:to tell} you…\nС сожалением сообщаем…",
     "*жалеть о сделанном*\nI regret {o:buying} these shoes.\nЖалею, что купил эти туфли."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Don't forget buying bread!",
    "good": "Don't forget to buy bread!",
    "why": "Не забыть сделать — to + глагол."
   },
   {
    "bad": "I remember to go to London when I was six.",
    "good": "I remember going to London when I was six.",
    "why": "Вспоминаю то, что было, — V-ing."
   },
   {
    "bad": "Stop to talk, please!",
    "good": "Stop talking, please!",
    "why": "Прекратить — stop + V-ing."
   }
  ],
  "remember": "{b:to V} — смотрим {b:вперёд}: сначала вспомнил или остановился, потом сделал. {o:V-ing} — смотрим {o:назад}: сначала сделал, потом вспоминаешь или жалеешь. *stop* + {o:V-ing} — прекратить.",
  "note": "*regret to* — официальное «с сожалением сообщаем»: в письмах и объявлениях. В обычной речи — regret + V-ing.",
  "examples": [
   {
    "en": "Did you remember to switch off the lights?",
    "ru": "Ты не забыл выключить свет?"
   },
   {
    "en": "I remember going to the circus with Grandad.",
    "ru": "Я помню, как ходил в цирк с дедушкой."
   },
   {
    "en": "On the way home we stopped to look at the shop windows.",
    "ru": "По дороге домой мы остановились посмотреть на витрины."
   },
   {
    "en": "Please stop making so much noise!",
    "ru": "Пожалуйста, хватит так шуметь!"
   },
   {
    "en": "I regret lending Tom my bike.",
    "ru": "Жалею, что одолжил Тому велосипед."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "to V — действие впереди (не забыть сделать; остановиться, чтобы). V-ing — действие уже было, или «прекратить».",
   "items": [
    {
     "q": "Remember ___ your receipt — you might need it.",
     "opts": [
      {
       "t": "to keep",
       "ok": true,
       "why": "Не забыть сделать — remember *to keep*."
      },
      {
       "t": "keeping",
       "why": "remember + V-ing — «помнить, как делал». А тут просьба не забыть: *to keep*."
      },
      {
       "t": "keep",
       "why": "После remember нужно to + глагол или -ing. Здесь: *to keep*."
      }
     ],
     "retry": {
      "q": "Please remember ___ the lights off when you leave.",
      "opts": [
       {
        "t": "to switch",
        "ok": true,
        "why": "Не забыть сделать — remember *to switch*."
       },
       {
        "t": "switching",
        "why": "remember + V-ing — «помнить, как делал». А тут просьба не забыть: *to switch*."
       },
       {
        "t": "switch",
        "why": "После remember нужно to + глагол или -ing. Здесь: *to switch*."
       }
      ]
     }
    },
    {
     "q": "I'll never forget ___ my first pocket money — I was so proud!",
     "opts": [
      {
       "t": "getting",
       "ok": true,
       "why": "Вспоминаю то, что уже было, — never forget *getting*."
      },
      {
       "t": "to get",
       "why": "forget + to V — «забыть сделать». А тут воспоминание о прошлом: *getting*."
      },
      {
       "t": "get",
       "why": "После forget нужно to + глагол или -ing. Здесь: *getting*."
      }
     ],
     "retry": {
      "q": "I remember ___ to the zoo with Grandad when I was five.",
      "opts": [
       {
        "t": "going",
        "ok": true,
        "why": "Вспоминаю то, что уже было, — remember *going*."
       },
       {
        "t": "to go",
        "why": "remember + to V — «не забыть сделать». А тут воспоминание: *going*."
       },
       {
        "t": "go",
        "why": "После remember нужно to + глагол или -ing. Здесь: *going*."
       }
      ]
     }
    },
    {
     "q": "On the way home we stopped ___ some ice cream.",
     "opts": [
      {
       "t": "to buy",
       "ok": true,
       "why": "Остановились, *чтобы* купить, — stopped *to buy*."
      },
      {
       "t": "buying",
       "why": "stop + V-ing — «перестать». Получится «перестали покупать мороженое». Нужно *to buy*."
      },
      {
       "t": "buy",
       "why": "После stop нужно to + глагол или -ing. Здесь: *to buy*."
      }
     ],
     "retry": {
      "q": "Stop ___! I'm trying to do my homework.",
      "opts": [
       {
        "t": "talking",
        "ok": true,
        "why": "Прекратить — stop + V-ing: *talking*."
       },
       {
        "t": "to talk",
        "why": "stop + to V — «остановиться, чтобы поговорить». А тут просьба замолчать: *talking*."
       },
       {
        "t": "talk",
        "why": "После stop нужно to + глагол или -ing. Здесь: *talking*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини начало и конец",
   "hint": "Подумай, что было раньше, а что потом. remember / forget + V-ing — уже было; + to V — ещё впереди.",
   "items": [
    {
     "pairs": [
      {
       "l": "I remember locking the door —",
       "r": "I'm sure I did it.",
       "why": "remember + V-ing — помню, как запер: уже сделал."
      },
      {
       "l": "Remember to lock the door",
       "r": "when you go out.",
       "why": "remember + to V — не забудь запереть потом."
      },
      {
       "l": "Sue stopped eating sweets —",
       "r": "she doesn't eat them any more.",
       "why": "stop + V-ing — перестала есть."
      },
      {
       "l": "Sue stopped to eat",
       "r": "because she was hungry after the walk.",
       "why": "stop + to V — остановилась, чтобы поесть."
      },
      {
       "l": "I regret spending all my money —",
       "r": "now I can't buy a present.",
       "why": "regret + V-ing — жалею о том, что уже сделал."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I forgot to post the letter —",
        "r": "it's still in my bag.",
        "why": "forget + to V — забыл сделать: письмо не отправлено."
       },
       {
        "l": "I'll never forget visiting Paris —",
        "r": "it was the best trip ever.",
        "why": "forget + V-ing — воспоминание о поездке."
       },
       {
        "l": "We stopped chatting —",
        "r": "the teacher was looking at us.",
        "why": "stop + V-ing — перестали болтать: учитель на нас смотрел."
       },
       {
        "l": "We stopped to chat",
        "r": "with our neighbour in the street.",
        "why": "stop + to V — остановились, чтобы поболтать."
       },
       {
        "l": "We regret to inform you",
        "r": "that the concert has been cancelled.",
        "why": "regret + to V — официально: с сожалением сообщаем."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "hint": "Не забыть сделать / остановиться, чтобы — *to* + V. Помнить, как делал / прекратить / жалеть о сделанном — V-ing.",
   "items": [
    {
     "q": "Don't forget ___ (buy) a birthday card for Gran!",
     "answers": [
      "to buy"
     ],
     "why": "Не забыть сделать — forget *to buy*.",
     "wrong": [
      {
       "a": [
        "buying"
       ],
       "why": "forget + V-ing — «забыть, как делал». Тут просьба не забыть: *to buy*."
      },
      {
       "a": [
        "buy"
       ],
       "why": "Нужно to + глагол: *to buy*."
      }
     ],
     "other": "Не забыть сделать — to + глагол.",
     "retry": {
      "q": "Did you remember ___ (feed) the cat this morning?",
      "answers": [
       "to feed"
      ],
      "why": "Не забыл сделать? — remember *to feed*.",
      "wrong": [
       {
        "a": [
         "feeding"
        ],
        "why": "remember + V-ing — «помнить, как делал». Тут вопрос «не забыл ли»: *to feed*."
       },
       {
        "a": [
         "feed"
        ],
        "why": "Нужно to + глагол: *to feed*."
       }
      ],
      "other": "Не забыть сделать — to + глагол."
     }
    },
    {
     "q": "I remember ___ (put) my wallet in my bag, but now it isn't there!",
     "answers": [
      "putting"
     ],
     "why": "Помню, как положил, — это уже было: remember *putting*.",
     "wrong": [
      {
       "a": [
        "to put"
       ],
       "why": "remember + to V — «не забыть положить». Но он уже положил и вспоминает: *putting*."
      },
      {
       "a": [
        "put"
       ],
       "why": "Нужна форма -ing: *putting* (в ней две t)."
      }
     ],
     "other": "Помнить, как делал, — V-ing.",
     "retry": {
      "q": "Kate will never forget ___ (win) her first race.",
      "answers": [
       "winning"
      ],
      "why": "Вспоминает то, что уже было, — forget *winning*.",
      "wrong": [
       {
        "a": [
         "to win"
        ],
        "why": "forget + to V — «забыть сделать». А тут воспоминание: *winning*."
       },
       {
        "a": [
         "wining",
         "win"
        ],
        "why": "Нужна форма -ing: *winning* (в ней две n)."
       }
      ],
      "other": "Помнить, как делал, — V-ing."
     }
    },
    {
     "q": "My dad stopped ___ (eat) junk food and lost five kilos.",
     "answers": [
      "eating"
     ],
     "why": "Прекратил — stop + V-ing: *eating*.",
     "wrong": [
      {
       "a": [
        "to eat"
       ],
       "why": "stop + to V — «остановился, чтобы поесть». А папа перестал есть фастфуд: *eating*."
      },
      {
       "a": [
        "eat"
       ],
       "why": "Нужна форма -ing: *eating*."
      }
     ],
     "other": "Прекратить — V-ing.",
     "retry": {
      "q": "Please stop ___ (spend) your money on video games!",
      "answers": [
       "spending"
      ],
      "why": "Прекратить — stop + V-ing: *spending*.",
      "wrong": [
       {
        "a": [
         "to spend"
        ],
        "why": "stop + to V — «остановиться, чтобы потратить». А тут «хватит тратить»: *spending*."
       },
       {
        "a": [
         "spend"
        ],
        "why": "Нужна форма -ing: *spending*."
       }
      ],
      "other": "Прекратить — V-ing."
     }
    },
    {
     "q": "I regret ___ (lend) Tom my bike — he broke it.",
     "answers": [
      "lending",
      "having lent"
     ],
     "why": "Жалею о сделанном — regret *lending*.",
     "wrong": [
      {
       "a": [
        "to lend"
       ],
       "why": "regret + to V — официальное «с сожалением сообщаю». Тут жалеет о сделанном: *lending*."
      },
      {
       "a": [
        "lend",
        "lent"
       ],
       "why": "Нужна форма -ing: *lending*."
      }
     ],
     "other": "Жалеть о сделанном — V-ing.",
     "retry": {
      "q": "Meg regrets ___ (buy) that expensive dress.",
      "answers": [
       "buying",
       "having bought"
      ],
      "why": "Жалеет о сделанном — regrets *buying*.",
      "wrong": [
       {
        "a": [
         "to buy"
        ],
        "why": "regret + to V — официальное «с сожалением сообщаю». Тут жалеет о покупке: *buying*."
       },
       {
        "a": [
         "buy",
         "bought"
        ],
        "why": "Нужна форма -ing: *buying*."
       }
      ],
      "other": "Жалеть о сделанном — V-ing."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "После магазина",
   "hint": "forget / remember + to V — не забыть сделать; + V-ing — помнить, как делал. stop + to V — остановиться, чтобы; + V-ing — прекратить. regret + V-ing — жалеть.",
   "items": [
    {
     "names": [
      "Amy",
      "Ben"
     ],
     "scene": "Эми и Бен возвращаются из торгового центра.",
     "lines": [
      {
       "who": 0,
       "t": "Oh no! I forgot ___ Mum's medicine at the chemist's!",
       "opts": [
        {
         "t": "to collect",
         "ok": true,
         "why": "Забыла сделать — forgot *to collect*."
        },
        {
         "t": "collecting",
         "why": "forget + V-ing — «забыть, как делала». А лекарство не забрали: *to collect*."
        },
        {
         "t": "collect",
         "why": "Нужно to + глагол: *to collect*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Don't worry. We can stop ___ it on the way home.",
       "opts": [
        {
         "t": "to get",
         "ok": true,
         "why": "Остановиться, *чтобы* забрать, — stop *to get*."
        },
        {
         "t": "getting",
         "why": "stop + V-ing — «перестать забирать». Нужно *to get*: остановимся, чтобы забрать."
        },
        {
         "t": "get",
         "why": "Нужно to + глагол: *to get*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Thanks. I really regret ___ all my money on that T-shirt.",
       "opts": [
        {
         "t": "spending",
         "ok": true,
         "why": "Жалеет о сделанном — regret *spending*."
        },
        {
         "t": "to spend",
         "why": "regret + to V — официальное «с сожалением сообщаю». Тут жалеет о покупке: *spending*."
        },
        {
         "t": "spend",
         "why": "Нужна форма -ing: *spending*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Stop ___! It looks great on you.",
       "opts": [
        {
         "t": "worrying",
         "ok": true,
         "why": "Прекрати — stop + V-ing: *worrying*."
        },
        {
         "t": "to worry",
         "why": "stop + to V — «остановись, чтобы поволноваться». Нужно *worrying*: перестань волноваться."
        },
        {
         "t": "worry",
         "why": "Нужна форма -ing: *worrying*."
        }
       ]
      }
     ],
     "why": "to V — действие ещё впереди; V-ing — уже было или «прекратить».",
     "retry": {
      "names": [
       "Dad",
       "Lucy"
      ],
      "scene": "Папа и Люси едут на машине к бабушке.",
      "lines": [
       {
        "who": 0,
        "t": "Lucy, did you remember ___ the front door?",
        "opts": [
         {
          "t": "to lock",
          "ok": true,
          "why": "Не забыла сделать? — remember *to lock*."
         },
         {
          "t": "locking",
          "why": "remember + V-ing — «помнить, как запирала». Папа спрашивает, не забыла ли: *to lock*."
         },
         {
          "t": "lock",
          "why": "Нужно to + глагол: *to lock*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, I remember ___ it. I even checked twice.",
        "opts": [
         {
          "t": "locking",
          "ok": true,
          "why": "Помнит, как заперла, — это уже было: remember *locking*."
         },
         {
          "t": "to lock",
          "why": "remember + to V — «не забыть запереть». А Люси уже заперла и помнит это: *locking*."
         },
         {
          "t": "lock",
          "why": "Нужна форма -ing: *locking*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Good. Let's stop ___ a coffee at the next café.",
        "opts": [
         {
          "t": "to have",
          "ok": true,
          "why": "Остановиться, *чтобы* выпить кофе, — stop *to have*."
         },
         {
          "t": "having",
          "why": "stop + V-ing — «перестать пить кофе». Нужно *to have*: остановимся, чтобы выпить."
         },
         {
          "t": "have",
          "why": "Нужно to + глагол: *to have*."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK. And please stop ___ so fast, Dad!",
        "opts": [
         {
          "t": "driving",
          "ok": true,
          "why": "Прекрати — stop + V-ing: *driving*."
         },
         {
          "t": "to drive",
          "why": "stop + to V — «остановись, чтобы вести». Нужно *driving*: перестань гнать."
         },
         {
          "t": "drive",
          "why": "Нужна форма -ing: *driving*."
         }
        ]
       }
      ],
      "why": "to V — действие ещё впереди; V-ing — уже было или «прекратить»."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Что было раньше?",
   "hint": "V-ing после remember / forget / regret — действие уже было. to V — действие будет после (не забыть сделать; остановиться, чтобы…).",
   "items": [
    {
     "cols": [
      "Действие уже было",
      "Действие будет потом"
     ],
     "why": "V-ing — смотрим назад, действие уже было. to V — смотрим вперёд, действие ещё впереди.",
     "cards": [
      {
       "t": "I remember paying for the tickets.",
       "c": 0,
       "why": "remember + V-ing — помню, как платил: уже было."
      },
      {
       "t": "Remember to pay for the tickets.",
       "c": 1,
       "why": "remember + to V — не забудь заплатить: впереди."
      },
      {
       "t": "I'll never forget meeting my favourite singer.",
       "c": 0,
       "why": "forget + V-ing — воспоминание о встрече: уже было."
      },
      {
       "t": "Don't forget to call me.",
       "c": 1,
       "why": "forget + to V — не забудь позвонить: впереди."
      },
      {
       "t": "She regrets buying the jacket.",
       "c": 0,
       "why": "regret + V-ing — жалеет о покупке: уже было."
      },
      {
       "t": "We stopped to look at the shop window.",
       "c": 1,
       "why": "stop + to V — остановились, а потом посмотрели."
      }
     ],
     "retry": {
      "cols": [
       "Действие уже было",
       "Действие будет потом"
      ],
      "why": "V-ing — смотрим назад, действие уже было. to V — смотрим вперёд, действие ещё впереди.",
      "cards": [
       {
        "t": "I remember locking the door.",
        "c": 0,
        "why": "remember + V-ing — помню, как запер: уже было."
       },
       {
        "t": "Remember to lock the door.",
        "c": 1,
        "why": "remember + to V — не забудь запереть: впереди."
       },
       {
        "t": "He'll never forget seeing the sea for the first time.",
        "c": 0,
        "why": "forget + V-ing — воспоминание: уже было."
       },
       {
        "t": "Don't forget to feed the dog.",
        "c": 1,
        "why": "forget + to V — не забудь покормить: впереди."
       },
       {
        "t": "I regret telling her my secret.",
        "c": 0,
        "why": "regret + V-ing — жалею, что рассказал: уже было."
       },
       {
        "t": "We stopped to buy some water.",
        "c": 1,
        "why": "stop + to V — остановились, а потом купили."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "Забыл сделать — *forgot to* V. Жалею о сделанном — *regret* V-ing. Больше не делает — *stopped* V-ing. Сокращения засчитаем.",
   "items": [
    {
     "src": "I didn't buy the bread. I forgot.",
     "task": "Используй forget: I forgot …",
     "answers": [
      "I forgot to buy the bread."
     ],
     "why": "Забыл сделать — forgot *to buy*.",
     "wrong": [
      {
       "a": [
        "I forgot buying the bread."
       ],
       "why": "forget + V-ing — «забыл, как покупал». А хлеб не купили: *to buy*."
      }
     ],
     "other": "Схема: I forgot to + глагол …",
     "retry": {
      "src": "Tom didn't call his gran. He forgot.",
      "task": "Используй forget: Tom forgot …",
      "answers": [
       "Tom forgot to call his gran."
      ],
      "why": "Забыл сделать — forgot *to call*.",
      "wrong": [
       {
        "a": [
         "Tom forgot calling his gran."
        ],
        "why": "forget + V-ing — «забыл, как звонил». А он не позвонил: *to call*."
       }
      ],
      "other": "Схема: Tom forgot to + глагол …"
     }
    },
    {
     "src": "I bought this phone, and now I'm sorry about it.",
     "task": "Используй regret: I regret …",
     "answers": [
      "I regret buying this phone.",
      "I regret having bought this phone."
     ],
     "why": "Жалею о сделанном — regret *buying*.",
     "wrong": [
      {
       "a": [
        "I regret to buy this phone."
       ],
       "why": "regret + to V — официальное «с сожалением сообщаю». Тут жалеют о покупке: *buying*."
      }
     ],
     "other": "Схема: I regret + V-ing …",
     "retry": {
      "src": "Jo told her sister the secret, and now she's sorry about it.",
      "task": "Используй regret: Jo regrets …",
      "answers": [
       "Jo regrets telling her sister the secret.",
       "Jo regrets having told her sister the secret."
      ],
      "why": "Жалеет о сделанном — regrets *telling*.",
      "wrong": [
       {
        "a": [
         "Jo regrets to tell her sister the secret."
        ],
        "why": "regret + to V — официальное «с сожалением сообщаю». Тут жалеет о сделанном: *telling*."
       }
      ],
      "other": "Схема: Jo regrets + V-ing …"
     }
    },
    {
     "src": "Max used to eat a lot of sweets, but he doesn't any more.",
     "task": "Используй stop: Max has …",
     "answers": [
      "Max has stopped eating sweets.",
      "Max has stopped eating a lot of sweets.",
      "Max's stopped eating sweets.",
      "Max's stopped eating a lot of sweets."
     ],
     "why": "Больше не делает — stopped + V-ing: *stopped eating*.",
     "wrong": [
      {
       "a": [
        "Max has stopped to eat sweets.",
        "Max has stopped to eat a lot of sweets."
       ],
       "why": "stop + to V — «остановился, чтобы поесть». А Макс перестал есть сладкое: *eating*."
      }
     ],
     "other": "Схема: Max has stopped + V-ing …",
     "retry": {
      "src": "My sister used to bite her nails, but she doesn't any more.",
      "task": "Используй stop: My sister has …",
      "answers": [
       "My sister has stopped biting her nails.",
       "My sister's stopped biting her nails."
      ],
      "why": "Больше не делает — stopped + V-ing: *stopped biting*.",
      "wrong": [
       {
        "a": [
         "My sister has stopped to bite her nails."
        ],
        "why": "stop + to V — «остановилась, чтобы погрызть». А она перестала: *biting*."
       }
      ],
      "other": "Схема: My sister has stopped + V-ing …"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Не забудь!",
   "hint": "Ищи глаголы после *remember to / don't forget to* — это то, что надо сделать потом. remember / forget + V-ing и stop + V-ing не отмечай.",
   "items": [
    {
     "task": "Записка от мамы. Нажми на все глаголы — дела, которые нужно не забыть сделать.",
     "text": "Remember to feed the cat. Don't forget to water the plants. I remember asking you about your room yesterday, so please don't forget to tidy it today! And stop playing computer games all evening.",
     "ok": [
      2,
      8,
      24
     ],
     "notes": {
      "13": "remember *asking* — мама вспоминает, что уже просила вчера.",
      "29": "stop *playing* — «хватит играть», это не дело на потом."
     },
     "why": "Не забыть сделать — remember / forget + to V: *feed*, *water*, *tidy*. А *remember asking* — это уже было; *stop playing* — «хватит играть».",
     "retry": {
      "task": "Сообщение от папы. Нажми на все глаголы — дела, которые нужно не забыть сделать.",
      "text": "Please remember to buy some milk. Don't forget to collect your sister at four. I'll never forget waiting for you for an hour last time! And remember to charge your phone.",
      "ok": [
       3,
       9,
       28
      ],
      "notes": {
       "17": "never forget *waiting* — папа вспоминает, как ждал в прошлый раз."
      },
      "why": "Не забыть сделать — remember / forget + to V: *buy*, *collect*, *charge*. А *never forget waiting* — воспоминание о прошлом разе."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Не забыть сделать — to V. Помнить, как делал / прекратить / жалеть о сделанном — V-ing.",
   "items": [
    {
     "s": "Don't forget closing the window when you go out.",
     "bad": 2,
     "fix": [
      "to close"
     ],
     "why": "Не забыть сделать — forget *to close*.",
     "wrong": [
      {
       "a": [
        "close"
       ],
       "why": "Нужно to + глагол: *to close*."
      }
     ],
     "pick": {
      "1": "*forget* стоит правильно — ошибка в глаголе после него.",
      "4": "*window* стоит правильно."
     },
     "retry": {
      "s": "Remember taking your keys!",
      "bad": 1,
      "fix": [
       "to take"
      ],
      "why": "Не забыть сделать — remember *to take*.",
      "wrong": [
       {
        "a": [
         "take"
        ],
        "why": "Нужно to + глагол: *to take*."
       }
      ],
      "pick": {
       "0": "*Remember* стоит правильно — ошибка в глаголе после него.",
       "3": "*keys* стоит правильно."
      }
     }
    },
    {
     "s": "I remember visit this museum when I was ten.",
     "bad": 2,
     "fix": [
      "visiting"
     ],
     "why": "Вспоминаю то, что было, — remember + V-ing: *visiting*.",
     "wrong": [
      {
       "a": [
        "to visit"
       ],
       "why": "remember + to V — «не забыть посетить». А тут воспоминание о детстве: *visiting*."
      },
      {
       "a": [
        "visited"
       ],
       "why": "После remember в этом значении — V-ing: *visiting*."
      }
     ],
     "pick": {
      "1": "*remember* стоит правильно — ошибка в форме глагола.",
      "7": "*was* стоит правильно."
     },
     "retry": {
      "s": "I'll never forget see the Tower of London for the first time.",
      "bad": 3,
      "fix": [
       "seeing"
      ],
      "why": "Вспоминаю то, что было, — never forget + V-ing: *seeing*.",
      "wrong": [
       {
        "a": [
         "to see"
        ],
        "why": "forget + to V — «забыть сделать». А тут воспоминание: *seeing*."
       },
       {
        "a": [
         "saw"
        ],
        "why": "После forget в этом значении — V-ing: *seeing*."
       }
      ],
      "pick": {
       "2": "*forget* стоит правильно — ошибка в форме глагола.",
       "10": "*for the first time* стоит правильно."
      }
     }
    },
    {
     "s": "Please stop make so much noise!",
     "bad": 2,
     "fix": [
      "making"
     ],
     "why": "Прекратить — stop + V-ing: *making*.",
     "wrong": [
      {
       "a": [
        "to make"
       ],
       "why": "stop + to V — «остановиться, чтобы». А тут «хватит шуметь»: *making*."
      },
      {
       "a": [
        "made"
       ],
       "why": "Нужна форма -ing: *making*."
      }
     ],
     "pick": {
      "1": "*stop* стоит правильно — ошибка в форме глагола после него.",
      "5": "*noise* стоит правильно."
     },
     "retry": {
      "s": "I regret buy this sofa — it's so uncomfortable.",
      "bad": 2,
      "fix": [
       "buying"
      ],
      "why": "Жалею о сделанном — regret + V-ing: *buying*.",
      "wrong": [
       {
        "a": [
         "to buy"
        ],
        "why": "regret + to V — официальное «с сожалением сообщаю». Тут жалеют о покупке: *buying*."
       },
       {
        "a": [
         "bought"
        ],
        "why": "Нужна форма -ing: *buying*."
       }
      ],
      "pick": {
       "1": "*regret* стоит правильно — ошибка в форме глагола.",
       "8": "*uncomfortable* стоит правильно."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Как всё было?",
   "hint": "stop + to V — остановиться, чтобы. remember + V-ing — помнить, что сделал. forget + to V — не сделать. regret + V-ing — жалеть о сделанном.",
   "items": [
    {
     "q": "*Jack:* «On our way to the cinema we stopped to buy popcorn. I remember paying for it, but I forgot to take my change. And I really regret leaving my wallet open on the seat — it's gone!» Верно ли это?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "*stopped to buy* — остановились, чтобы купить. *remember paying* — заплатил. *forgot to take* — не взял. *regret leaving* — жалеет.",
     "rows": [
      {
       "s": "Jack and his friends stopped going to the cinema.",
       "ok": false,
       "why": "stopped *to buy* popcorn — остановились, чтобы купить попкорн. В кино ходить не перестали.",
       "brief": "stopped to buy — остановились купить."
      },
      {
       "s": "Jack paid for the popcorn.",
       "ok": true,
       "why": "I remember *paying* — помню, как заплатил: это было.",
       "brief": "Да, заплатил."
      },
      {
       "s": "Jack took his change.",
       "ok": false,
       "why": "I forgot *to take* my change — забыл взять сдачу.",
       "brief": "Забыл взять."
      },
      {
       "s": "Jack is sorry that he left his wallet open.",
       "ok": true,
       "why": "I regret *leaving* — жалею, что оставил.",
       "brief": "Да, жалеет."
      }
     ],
     "retry": {
      "q": "*Emma:* «I'll never forget visiting London last summer. I always remember to call Gran on Sundays, but last Sunday I forgot. Oh, and Dad has stopped working at weekends — great!» Верно ли это?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "*never forget visiting* — побывала. *remember to call* — обычно звонит. *forgot* — в прошлое воскресенье не позвонила. *stopped working* — больше не работает.",
      "rows": [
       {
        "s": "Emma visited London.",
        "ok": true,
        "why": "I'll never forget *visiting* London — воспоминание о поездке: была.",
        "brief": "Да, была."
       },
       {
        "s": "Emma usually phones Gran on Sundays.",
        "ok": true,
        "why": "I always remember *to call* Gran — не забывает звонить.",
        "brief": "Да, обычно звонит."
       },
       {
        "s": "Emma phoned Gran last Sunday.",
        "ok": false,
        "why": "but last Sunday I *forgot* — в прошлое воскресенье забыла.",
        "brief": "Забыла."
       },
       {
        "s": "Dad still works at weekends.",
        "ok": false,
        "why": "Dad has stopped *working* at weekends — перестал работать по выходным.",
        "brief": "Перестал."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Одно слово лишнее. Не забыть — to V; хватит / жалею — V-ing.",
   "items": [
    {
     "ru": "Не забудь купить подарок для Мег.",
     "words": [
      "Don't",
      "forget",
      "to",
      "buy",
      "a",
      "present",
      "for",
      "Meg"
     ],
     "extra": [
      "buying"
     ],
     "extraWhy": {
      "buying": "forget + V-ing — «забыть, как покупал». Нужно *to buy*."
     },
     "answer": "Don't forget to buy a present for Meg.",
     "why": "Не забыть сделать — forget *to buy*.",
     "other": "Начни с Don't forget …",
     "retry": {
      "ru": "Не забудь позвонить мне вечером.",
      "words": [
       "Remember",
       "to",
       "call",
       "me",
       "in",
       "the",
       "evening"
      ],
      "extra": [
       "calling"
      ],
      "extraWhy": {
       "calling": "remember + V-ing — «помнить, как звонил». Нужно *to call*."
      },
      "answer": "Remember to call me in the evening.",
      "why": "Не забыть сделать — remember *to call*.",
      "other": "Начни с Remember …"
     }
    },
    {
     "ru": "Я жалею, что потратил все деньги.",
     "words": [
      "I",
      "regret",
      "spending",
      "all",
      "my",
      "money"
     ],
     "extra": [
      "to"
     ],
     "extraWhy": {
      "to": "regret + to V — официальное «с сожалением сообщаю». Тут нужно *spending*, без to."
     },
     "answer": "I regret spending all my money.",
     "why": "Жалею о сделанном — regret *spending*.",
     "other": "Начни с I regret …",
     "retry": {
      "ru": "Хватит есть столько сладкого!",
      "words": [
       "Stop",
       "eating",
       "so",
       "many",
       "sweets"
      ],
      "extra": [
       "to"
      ],
      "extraWhy": {
       "to": "stop + to V — «остановиться, чтобы». Тут «хватит есть»: *eating*, без to."
      },
      "answer": "Stop eating so many sweets!",
      "why": "Прекратить — stop + V-ing: *eating*.",
      "other": "Начни с Stop …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "V-ing после remember / forget / regret — уже было. to V — ещё впереди.",
   "items": [
    {
     "q": "В четырёх предложениях вспоминают то, что уже было. В одном — нет. Найди его.",
     "why": "*Remember to post* — «не забудь отправить»: действие ещё впереди. В остальных V-ing — вспоминают прошлое.",
     "cards": [
      {
       "t": "Remember to post the letter.",
       "ok": true,
       "why": "Лишнее: to V — действие впереди, письмо ещё не отправлено."
      },
      {
       "t": "I remember meeting her.",
       "why": "Подходит: remember + V-ing — уже было."
      },
      {
       "t": "I regret saying that.",
       "why": "Подходит: regret + V-ing — уже сказал."
      },
      {
       "t": "I'll never forget seeing the sea.",
       "why": "Подходит: forget + V-ing — уже было."
      },
      {
       "t": "I remember going there as a child.",
       "why": "Подходит: remember + V-ing — было в детстве."
      }
     ],
     "retry": {
      "q": "В четырёх предложениях действие с to ещё впереди. В одном человек просто перестал что-то делать. Найди его.",
      "why": "*She stopped crying* — «перестала плакать», stop + V-ing. В остальных to V — действие впереди.",
      "cards": [
       {
        "t": "She stopped crying.",
        "ok": true,
        "why": "Лишнее: stop + V-ing — прекратила."
       },
       {
        "t": "Don't forget to lock the door.",
        "why": "Подходит: forget + to V — запереть потом."
       },
       {
        "t": "Remember to bring your passport.",
        "why": "Подходит: remember + to V — взять потом."
       },
       {
        "t": "We stopped to have a rest.",
        "why": "Подходит: stop + to V — остановились, чтобы отдохнуть."
       },
       {
        "t": "Did you remember to buy milk?",
        "why": "Подходит: remember + to V — купить (после того, как вспомнил)."
       }
      ]
     }
    }
   ]
  }
 ]
};
