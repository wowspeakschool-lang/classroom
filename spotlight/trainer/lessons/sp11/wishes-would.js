/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-wishes-would",
 "grade": 11,
 "group": "10+",
 "module": "Module 7 · In days to come",
 "topic": "Wishes (I wish / If only)",
 "title": "I wish you would…: If only it would stop!",
 "memo": {
  "rule": "*I wish* / *If only* + кто-то + {b:would} + глагол — нас раздражает чьё-то поведение или ситуация, и мы хотим, чтобы это изменилось. По-русски: «хоть бы ты…», «ну когда же…».",
  "table": {
   "head": [
    "",
    "Схема",
    "Пример"
   ],
   "rows": [
    [
     "Хотим, чтобы\nсделал",
     "you / he / it… +\n{b:would} + глагол",
     "I wish you {b:would} turn off the TV.\nХоть бы ты выключил телевизор."
    ],
    [
     "Хотим, чтобы\nперестал",
     "you / he / it… +\n{r:wouldn't} + глагол",
     "I wish he {r:wouldn't} use my laptop.\nХоть бы он не брал мой ноутбук."
    ],
    [
     "Ситуация:\nпогода, техника",
     "it / the bus… +\n{b:would} + глагол",
     "I wish the Wi-Fi {b:would} work.\nХоть бы вай-фай заработал."
    ],
    [
     "Вежливая\nпросьба",
     "I wish you\n{b:would} + глагол",
     "I wish you {b:would} sit down.\nСядь, пожалуйста."
    ]
   ]
  },
  "tables": [
   {
    "title": "I wish или If only?",
    "head": [
     "",
     "Как звучит",
     "Пример"
    ],
    "rows": [
     [
      "{p:I wish}",
      "спокойнее:\n«хорошо бы»",
      "I wish the bus would come.\nХорошо бы автобус пришёл."
     ],
     [
      "{p:If only}",
      "*сильнее*, с чувством,\nчасто с «!»",
      "If only it would stop raining!\nНу когда же кончится дождь!"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I wish you will call me.",
    "good": "I wish you would call me.",
    "why": "После wish / if only — не will, а *would*."
   },
   {
    "bad": "If only he would to listen!",
    "good": "If only he would listen!",
    "why": "После would — глагол без *to*."
   },
   {
    "bad": "I wish she would stops talking.",
    "good": "I wish she would stop talking.",
    "why": "После would — глагол без *-s*."
   }
  ],
  "remember": "После I wish / If only + кто-то — {b:would} или {r:wouldn't} + глагол без to и без -s. *will* и *won't* тут не бывает.",
  "note": "*If only* = I wish, только эмоциональнее. Грамматика после них одинаковая.",
  "examples": [
   {
    "en": "I wish you would stop checking your phone at dinner.",
    "ru": "Хоть бы ты перестал смотреть в телефон за ужином."
   },
   {
    "en": "If only my brother wouldn't take my headphones!",
    "ru": "Ну хоть бы брат не брал мои наушники!"
   },
   {
    "en": "I wish my computer would work faster.",
    "ru": "Хоть бы мой компьютер работал быстрее."
   },
   {
    "en": "I wish you would listen to me, please.",
    "ru": "Послушай меня, пожалуйста. (вежливая просьба)"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "После I wish / If only + кто-то — *would* (сделал бы) или *wouldn't* (перестал бы) + глагол без to.",
   "items": [
    {
     "q": "My brother plays computer games all night. I wish he ___ go to bed earlier.",
     "opts": [
      {
       "t": "would",
       "ok": true,
       "why": "Хотим, чтобы брат изменил привычку: I wish he *would* go."
      },
      {
       "t": "will",
       "why": "После wish / if only *will* не ставят — нужно *would*."
      },
      {
       "t": "would to",
       "why": "После would глагол идёт без to: would + глагол."
      }
     ],
     "retry": {
      "q": "Our neighbours are so noisy. I wish they ___ turn their music down.",
      "opts": [
       {
        "t": "would",
        "ok": true,
        "why": "Хотим, чтобы соседи изменили поведение: I wish they *would* turn."
       },
       {
        "t": "will",
        "why": "После wish / if only *will* не ставят — нужно *would*."
       },
       {
        "t": "would to",
        "why": "После would глагол идёт без to: would + глагол."
       }
      ]
     }
    },
    {
     "q": "Dad is always checking his phone at dinner. If only he ___ put it away!",
     "opts": [
      {
       "t": "would",
       "ok": true,
       "why": "Хотим, чтобы папа изменил поведение: If only he *would* put it away."
      },
      {
       "t": "will",
       "why": "После wish / if only *will* не ставят — нужно *would*."
      },
      {
       "t": "puts",
       "why": "Это желание, чтобы он изменил поведение: If only he *would* put — would + глагол."
      }
     ],
     "retry": {
      "q": "Mum keeps sending me messages during lessons. If only she ___ stop!",
      "opts": [
       {
        "t": "would",
        "ok": true,
        "why": "Хотим, чтобы мама перестала: If only she *would* stop."
       },
       {
        "t": "will",
        "why": "После wish / if only *will* не ставят — нужно *would*."
       },
       {
        "t": "stops",
        "why": "Это желание, чтобы она изменила поведение: If only she *would* stop — would + глагол."
       }
      ]
     }
    },
    {
     "q": "My little brother always reads my messages. I wish he ___ do that.",
     "opts": [
      {
       "t": "wouldn't",
       "ok": true,
       "why": "Хотим, чтобы он *перестал* это делать: wouldn't + глагол."
      },
      {
       "t": "won't",
       "why": "После wish won't не ставят — нужно *wouldn't*."
      },
      {
       "t": "doesn't",
       "why": "Мы не описываем факт, а хотим, чтобы он перестал: I wish he *wouldn't* do that."
      }
     ],
     "retry": {
      "q": "Tom always interrupts me when I'm talking. I wish he ___ interrupt me.",
      "opts": [
       {
        "t": "wouldn't",
        "ok": true,
        "why": "Хотим, чтобы он *перестал* перебивать: wouldn't + глагол."
       },
       {
        "t": "won't",
        "why": "После wish won't не ставят — нужно *wouldn't*."
       },
       {
        "t": "doesn't",
        "why": "Мы не описываем факт, а хотим, чтобы он перестал: I wish he *wouldn't* interrupt me."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что тебя раздражает — и чего ты хочешь?",
   "hint": "Подумай, что именно раздражает и что человек хочет изменить: сделать что-то (would) или перестать (wouldn't).",
   "items": [
    {
     "pairs": [
      {
       "l": "Your friend never answers your messages.",
       "r": "I wish you would answer my messages.",
       "why": "Друг не отвечает — хочешь, чтобы *отвечал*: would answer."
      },
      {
       "l": "It has been raining all week.",
       "r": "If only it would stop raining!",
       "why": "Про погоду тоже можно: it *would* stop raining."
      },
      {
       "l": "Your brother always takes your charger.",
       "r": "I wish he wouldn't take my charger.",
       "why": "Брат берёт зарядку — хочешь, чтобы *не брал*: wouldn't take."
      },
      {
       "l": "The bus is late again.",
       "r": "I wish the bus would come.",
       "why": "Автобуса нет — хочешь, чтобы *пришёл*: the bus would come."
      },
      {
       "l": "A boy is talking loudly on the phone in the library.",
       "r": "I wish he wouldn't talk so loudly.",
       "why": "Он говорит громко — хочешь, чтобы *не говорил* так громко: wouldn't talk."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Your neighbour's dog barks all night.",
        "r": "If only that dog would stop barking!",
        "why": "Собака лает — хочешь, чтобы *перестала*: would stop barking."
       },
       {
        "l": "Your computer is very slow today.",
        "r": "I wish my computer would work faster.",
        "why": "Компьютер медленный — хочешь, чтобы *работал быстрее*: would work faster."
       },
       {
        "l": "Your sister always borrows your clothes.",
        "r": "I wish she wouldn't borrow my clothes.",
        "why": "Сестра берёт одежду — хочешь, чтобы *не брала*: wouldn't borrow."
       },
       {
        "l": "Your friend is always late.",
        "r": "I wish you would come on time.",
        "why": "Друг опаздывает — хочешь, чтобы *приходил вовремя*: would come on time."
       },
       {
        "l": "Your little brother keeps shouting.",
        "r": "I wish he wouldn't shout.",
        "why": "Брат кричит — хочешь, чтобы *не кричал*: wouldn't shout."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши would или wouldn't + глагол",
   "hint": "Хотим, чтобы человек что-то сделал — *would* + глагол; чтобы перестал — *wouldn't* + глагол. Без to и без -s.",
   "items": [
    {
     "q": "Your phone is ringing all the time! I wish you ___ (switch) it off.",
     "answers": [
      "would switch",
      "'d switch"
     ],
     "why": "Хотим, чтобы человек выключил телефон: I wish you *would switch* it off.",
     "wrong": [
      {
       "a": [
        "will switch"
       ],
       "why": "После wish will не ставят — нужно *would* switch."
      },
      {
       "a": [
        "would switches",
        "would to switch"
       ],
       "why": "После would — глагол без -s и без to: *would switch*."
      },
      {
       "a": [
        "wouldn't switch",
        "would not switch"
       ],
       "why": "Мы хотим, чтобы телефон *выключили*, а не наоборот: *would switch*."
      }
     ],
     "other": "Нужно would + глагол в начальной форме.",
     "retry": {
      "q": "The TV is too loud. I wish you ___ (turn) it down.",
      "answers": [
       "would turn",
       "'d turn"
      ],
      "why": "Хотим, чтобы человек сделал тише: I wish you *would turn* it down.",
      "wrong": [
       {
        "a": [
         "will turn"
        ],
        "why": "После wish will не ставят — нужно *would* turn."
       },
       {
        "a": [
         "would turns",
         "would to turn"
        ],
        "why": "После would — глагол без -s и без to: *would turn*."
       },
       {
        "a": [
         "wouldn't turn",
         "would not turn"
        ],
        "why": "Мы хотим, чтобы звук *убавили*: *would turn* it down."
       }
      ],
      "other": "Нужно would + глагол в начальной форме."
     }
    },
    {
     "q": "My cousin always eats all my sweets. I wish he ___ (eat) them!",
     "answers": [
      "wouldn't eat",
      "would not eat"
     ],
     "why": "Хотим, чтобы он *перестал* есть: I wish he *wouldn't eat* them.",
     "wrong": [
      {
       "a": [
        "would eat"
       ],
       "why": "Мы хотим, чтобы он *не* ел конфеты: *wouldn't* eat."
      },
      {
       "a": [
        "won't eat",
        "doesn't eat"
       ],
       "why": "Это желание, чтобы он изменил поведение: *wouldn't* eat."
      }
     ],
     "other": "Хотим, чтобы перестал, — wouldn't + глагол.",
     "retry": {
      "q": "Lucy always reads my diary. I wish she ___ (read) it!",
      "answers": [
       "wouldn't read",
       "would not read"
      ],
      "why": "Хотим, чтобы она *перестала* читать: I wish she *wouldn't read* it.",
      "wrong": [
       {
        "a": [
         "would read"
        ],
        "why": "Мы хотим, чтобы она *не* читала дневник: *wouldn't* read."
       },
       {
        "a": [
         "won't read",
         "doesn't read"
        ],
        "why": "Это желание, чтобы она изменила поведение: *wouldn't* read."
       }
      ],
      "other": "Хотим, чтобы перестала, — wouldn't + глагол."
     }
    },
    {
     "q": "It's freezing and it's still snowing. If only it ___ (stop)!",
     "answers": [
      "would stop"
     ],
     "why": "Про погоду: If only it *would stop*!",
     "wrong": [
      {
       "a": [
        "will stop"
       ],
       "why": "После if only will не ставят — нужно *would* stop."
      },
      {
       "a": [
        "would stops",
        "would to stop",
        "stops"
       ],
       "why": "Нужно would + глагол без -s и без to: *would stop*."
      }
     ],
     "other": "Нужно would + глагол.",
     "retry": {
      "q": "We've been waiting for an hour. If only the train ___ (come)!",
      "answers": [
       "would come"
      ],
      "why": "Хотим, чтобы поезд пришёл: If only the train *would come*!",
      "wrong": [
       {
        "a": [
         "will come"
        ],
        "why": "После if only will не ставят — нужно *would* come."
       },
       {
        "a": [
         "would comes",
         "would to come",
         "comes"
        ],
        "why": "Нужно would + глагол без -s и без to: *would come*."
       }
      ],
      "other": "Нужно would + глагол."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Кто за компьютером?",
   "hint": "Хотим, чтобы сделал, — *would* + глагол; чтобы перестал — *wouldn't* + глагол. «Хоть бы…!» с чувством — *If only*.",
   "items": [
    {
     "names": [
      "Emma",
      "Jack"
     ],
     "scene": "Emma needs the family computer for her project, but her brother Jack has been playing on it for hours.",
     "lines": [
      {
       "who": 0,
       "t": "Jack, you've been playing for three hours! I wish you ___ let me use the computer.",
       "opts": [
        {
         "t": "would",
         "ok": true,
         "why": "Хочет, чтобы брат *дал* компьютер: would let."
        },
        {
         "t": "will",
         "why": "После wish / if only *will* не ставят — нужно *would*."
        },
        {
         "t": "would to",
         "why": "После would глагол идёт без to: would + глагол."
        }
       ]
      },
      {
       "who": 1,
       "t": "Just ten more minutes, OK?"
      },
      {
       "who": 0,
       "t": "You always say that! I wish you ___ say 'ten more minutes' every time.",
       "opts": [
        {
         "t": "wouldn't",
         "ok": true,
         "why": "Хочет, чтобы он *перестал* так говорить: wouldn't say."
        },
        {
         "t": "won't",
         "why": "После wish won't не ставят — нужно *wouldn't*."
        },
        {
         "t": "would",
         "why": "Эмма хочет, чтобы он *не* говорил так: *wouldn't* say."
        }
       ]
      },
      {
       "who": 1,
       "t": "Fine, fine. But I wish you ___ shout at me.",
       "opts": [
        {
         "t": "wouldn't",
         "ok": true,
         "why": "Хочет, чтобы сестра *не* кричала: wouldn't shout."
        },
        {
         "t": "won't",
         "why": "После wish won't не ставят — нужно *wouldn't*."
        },
        {
         "t": "wouldn't to",
         "why": "После wouldn't глагол идёт без to: wouldn't shout."
        }
       ]
      },
      {
       "who": 0,
       "t": "___ you would just listen to me for once!",
       "opts": [
        {
         "t": "If only",
         "ok": true,
         "why": "Желание с сильным чувством — *If only* … would …!"
        },
        {
         "t": "If",
         "why": "Одно if не выражает желания. «Хоть бы» — *If only*."
        },
        {
         "t": "Only if",
         "why": "Only if — «только если». «Хоть бы» — *If only*."
        }
       ]
      }
     ],
     "why": "would / wouldn't + глагол без to; If only — то же, что I wish, но с чувством.",
     "retry": {
      "names": [
       "Dad",
       "Lily"
      ],
      "scene": "Lily and her dad are waiting for a bus in the rain.",
      "lines": [
       {
        "who": 1,
        "t": "Dad, we've been here for forty minutes!"
       },
       {
        "who": 0,
        "t": "I know. I wish the bus ___ come.",
        "opts": [
         {
          "t": "would",
          "ok": true,
          "why": "Хотим, чтобы автобус *пришёл*: the bus would come."
         },
         {
          "t": "will",
          "why": "После wish / if only *will* не ставят — нужно *would*."
         },
         {
          "t": "comes",
          "why": "Это желание, а не факт: I wish the bus *would* come."
         }
        ]
       },
       {
        "who": 1,
        "t": "And I wish it ___ rain so much.",
        "opts": [
         {
          "t": "wouldn't",
          "ok": true,
          "why": "Хочет, чтобы дождь *не* лил так: it wouldn't rain."
         },
         {
          "t": "won't",
          "why": "После wish won't не ставят — нужно *wouldn't*."
         },
         {
          "t": "would",
          "why": "Лили хочет, чтобы дождь *не* шёл так сильно: *wouldn't* rain."
         }
        ]
       },
       {
        "who": 0,
        "t": "It's getting dark. ___ the bus would come now!",
        "opts": [
         {
          "t": "If only",
          "ok": true,
          "why": "Желание с сильным чувством — *If only* … would …!"
         },
         {
          "t": "If",
          "why": "Одно if не выражает желания. «Хоть бы» — *If only*."
         },
         {
          "t": "Only if",
          "why": "Only if — «только если». «Хоть бы» — *If only*."
         }
        ]
       },
       {
        "who": 1,
        "t": "There it is! I wish they ___ put more buses on this route.",
        "opts": [
         {
          "t": "would",
          "ok": true,
          "why": "Хочет, чтобы автобусов *стало больше*: they would put."
         },
         {
          "t": "will",
          "why": "После wish / if only *will* не ставят — нужно *would*."
         },
         {
          "t": "would to",
          "why": "После would глагол идёт без to: would + глагол."
         }
        ]
       }
      ],
      "why": "would / wouldn't + глагол без to; If only — то же, что I wish, но с чувством."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Правильно или с ошибкой?",
   "hint": "Правильно: I wish / If only + кто-то + would / wouldn't + глагол без to и без -s.",
   "items": [
    {
     "cols": [
      "Правильно",
      "С ошибкой"
     ],
     "why": "После wish / if only — would / wouldn't + глагол без to и без -s.",
     "cards": [
      {
       "t": "I wish you would help me.",
       "c": 0,
       "why": "Верно: would + глагол."
      },
      {
       "t": "I wish you will help me.",
       "c": 1,
       "why": "Ошибка: после wish — *would*, а не will."
      },
      {
       "t": "If only he wouldn't shout!",
       "c": 0,
       "why": "Верно: wouldn't + глагол."
      },
      {
       "t": "If only he would to listen!",
       "c": 1,
       "why": "Ошибка: после would без to — would *listen*."
      },
      {
       "t": "I wish the rain would stop.",
       "c": 0,
       "why": "Верно: про погоду тоже would + глагол."
      },
      {
       "t": "I wish she would calls me.",
       "c": 1,
       "why": "Ошибка: после would без -s — would *call*."
      }
     ],
     "retry": {
      "cols": [
       "Правильно",
       "С ошибкой"
      ],
      "why": "После wish / if only — would / wouldn't + глагол без to и без -s.",
      "cards": [
       {
        "t": "I wish they would be quiet.",
        "c": 0,
        "why": "Верно: would + глагол."
       },
       {
        "t": "I wish they will be quiet.",
        "c": 1,
        "why": "Ошибка: после wish — *would*, а не will."
       },
       {
        "t": "If only she would answer!",
        "c": 0,
        "why": "Верно: would + глагол."
       },
       {
        "t": "If only she would answers!",
        "c": 1,
        "why": "Ошибка: после would без -s — would *answer*."
       },
       {
        "t": "I wish my laptop wouldn't freeze.",
        "c": 0,
        "why": "Верно: wouldn't + глагол."
       },
       {
        "t": "I wish my laptop won't freeze.",
        "c": 1,
        "why": "Ошибка: после wish — *wouldn't*, а не won't."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи через I wish / If only",
   "hint": "Просьбу или жалобу превращаем в I wish / If only + кто-то + *would* / *wouldn't* + глагол.",
   "items": [
    {
     "src": "Please close the window.",
     "task": "Начни с I wish you…",
     "answers": [
      "I wish you would close the window.",
      "I wish you'd close the window."
     ],
     "why": "Просьба → I wish you *would* + глагол.",
     "wrong": [
      {
       "a": [
        "I wish you will close the window."
       ],
       "why": "После wish — *would*, а не will."
      },
      {
       "a": [
        "I wish you would to close the window.",
        "I wish you to close the window."
       ],
       "why": "Нужно would + глагол без to: would close."
      }
     ],
     "other": "I wish you would + глагол …",
     "retry": {
      "src": "Please help me with my project.",
      "task": "Начни с I wish you…",
      "answers": [
       "I wish you would help me with my project.",
       "I wish you'd help me with my project."
      ],
      "why": "Просьба → I wish you *would* + глагол.",
      "wrong": [
       {
        "a": [
         "I wish you will help me with my project."
        ],
        "why": "После wish — *would*, а не will."
       },
       {
        "a": [
         "I wish you would to help me with my project.",
         "I wish you to help me with my project."
        ],
        "why": "Нужно would + глагол без to: would help."
       }
      ],
      "other": "I wish you would + глагол …"
     }
    },
    {
     "src": "Don't use my phone!",
     "task": "Начни с I wish you… (чтобы человек этого НЕ делал)",
     "answers": [
      "I wish you wouldn't use my phone.",
      "I wish you would not use my phone.",
      "I wish you would stop using my phone.",
      "I wish you'd stop using my phone."
     ],
     "why": "«Не делай» → I wish you *wouldn't* + глагол.",
     "wrong": [
      {
       "a": [
        "I wish you won't use my phone."
       ],
       "why": "После wish — *wouldn't*, а не won't."
      },
      {
       "a": [
        "I wish you would use my phone."
       ],
       "why": "Получилось «хоть бы ты пользовался моим телефоном». Нужно *wouldn't* use."
      }
     ],
     "other": "I wish you wouldn't + глагол …",
     "retry": {
      "src": "Don't play loud music at night!",
      "task": "Начни с I wish you… (чтобы человек этого НЕ делал)",
      "answers": [
       "I wish you wouldn't play loud music at night.",
       "I wish you would not play loud music at night.",
       "I wish you would stop playing loud music at night.",
       "I wish you'd stop playing loud music at night."
      ],
      "why": "«Не делай» → I wish you *wouldn't* + глагол.",
      "wrong": [
       {
        "a": [
         "I wish you won't play loud music at night."
        ],
        "why": "После wish — *wouldn't*, а не won't."
       },
       {
        "a": [
         "I wish you would play loud music at night."
        ],
        "why": "Получилось «хоть бы ты включал громкую музыку». Нужно *wouldn't* play."
       }
      ],
      "other": "I wish you wouldn't + глагол …"
     }
    },
    {
     "src": "I wish my brother would stop teasing me.",
     "task": "Скажи эмоциональнее: начни с If only…",
     "answers": [
      "If only my brother would stop teasing me!"
     ],
     "why": "If only — то же, что I wish, но сильнее. Остальное не меняется: *If only* my brother would stop teasing me!",
     "wrong": [
      {
       "a": [
        "If only my brother will stop teasing me!"
       ],
       "why": "После if only — *would*, а не will."
      },
      {
       "a": [
        "If my brother would stop teasing me!",
        "Only if my brother would stop teasing me!"
       ],
       "why": "Нужно именно *If only* — «хоть бы»."
      }
     ],
     "other": "If only + остальное без изменений.",
     "retry": {
      "src": "I wish this lesson would end.",
      "task": "Скажи эмоциональнее: начни с If only…",
      "answers": [
       "If only this lesson would end!"
      ],
      "why": "If only — то же, что I wish, но сильнее: *If only* this lesson would end!",
      "wrong": [
       {
        "a": [
         "If only this lesson will end!"
        ],
        "why": "После if only — *would*, а не will."
       },
       {
        "a": [
         "If this lesson would end!",
         "Only if this lesson would end!"
        ],
        "why": "Нужно именно *If only* — «хоть бы»."
       }
      ],
      "other": "If only + остальное без изменений."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Три фразы построены по правилу, одна — с ошибкой.",
   "items": [
    {
     "q": "Три фразы верные, одна — с ошибкой. Найди её.",
     "cards": [
      {
       "t": "I wish you would listen.",
       "why": "Верно: would + глагол."
      },
      {
       "t": "If only it would snow!",
       "why": "Верно: про погоду — it would + глагол."
      },
      {
       "t": "I wish you will listen.",
       "ok": true,
       "why": "Ошибка: после wish не will, а *would* listen."
      },
      {
       "t": "I wish he wouldn't lie.",
       "why": "Верно: wouldn't + глагол."
      }
     ],
     "why": "После wish / if only — would / wouldn't + глагол.",
     "retry": {
      "q": "Три фразы верные, одна — с ошибкой. Найди её.",
      "cards": [
       {
        "t": "If only they would call!",
        "why": "Верно: would + глагол."
       },
       {
        "t": "I wish she would to call.",
        "ok": true,
        "why": "Ошибка: после would без to — would *call*."
       },
       {
        "t": "I wish she wouldn't cry.",
        "why": "Верно: wouldn't + глагол."
       },
       {
        "t": "I wish the phone would ring.",
        "why": "Верно: would + глагол."
       }
      ],
      "why": "После wish / if only — would / wouldn't + глагол без to."
     }
    },
    {
     "q": "Три фразы — желание, чтобы кто-то изменил поведение. Одна — нет. Найди её.",
     "cards": [
      {
       "t": "I wish you would tidy your room.",
       "why": "Подходит: хотим, чтобы человек убрался."
      },
      {
       "t": "If only he wouldn't snore!",
       "why": "Подходит: хотим, чтобы он перестал храпеть."
      },
      {
       "t": "I will tidy my room.",
       "ok": true,
       "why": "Лишнее: это обещание о себе (will), а не желание, чтобы кто-то изменился."
      },
      {
       "t": "I wish they would be on time.",
       "why": "Подходит: хотим, чтобы они приходили вовремя."
      }
     ],
     "why": "Желание изменить чужое поведение — I wish / If only + кто-то + would.",
     "retry": {
      "q": "Три фразы — желание, чтобы кто-то изменил поведение. Одна — нет. Найди её.",
      "cards": [
       {
        "t": "I wish you wouldn't shout.",
        "why": "Подходит: хотим, чтобы человек не кричал."
       },
       {
        "t": "I won't shout.",
        "ok": true,
        "why": "Лишнее: это обещание о себе (won't), а не желание, чтобы кто-то изменился."
       },
       {
        "t": "If only she would smile!",
        "why": "Подходит: хотим, чтобы она улыбнулась."
       },
       {
        "t": "I wish he would help me.",
        "why": "Подходит: хотим, чтобы он помог."
       }
      ],
      "why": "Желание изменить чужое поведение — I wish / If only + кто-то + would."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "I wish / If only + кто-то + would / wouldn't + глагол. If only — то же, но эмоциональнее.",
   "items": [
    {
     "q": "Оцени каждое утверждение.",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "«If only you would listen!» звучит эмоциональнее, чем «I wish you would listen».",
       "ok": true,
       "why": "Так и есть: If only — сильнее, с чувством.",
       "brief": "If only — сильнее."
      },
      {
       "s": "«I wish you would sit down» может быть вежливой просьбой: «Сядь, пожалуйста».",
       "ok": true,
       "why": "Да, I wish you would… бывает вежливой просьбой.",
       "brief": "Да, вежливая просьба."
      },
      {
       "s": "После I wish можно сказать will: «I wish you will help me».",
       "ok": false,
       "why": "После wish will не бывает: I wish you *would* help me.",
       "brief": "Нужно would."
      },
      {
       "s": "«I wish he wouldn't shout» значит «Хоть бы он не кричал».",
       "ok": true,
       "why": "Верно: wouldn't — хотим, чтобы перестал.",
       "brief": "wouldn't = чтобы не…"
      },
      {
       "s": "После would глагол идёт с to: «I wish she would to stop».",
       "ok": false,
       "why": "После would — без to: I wish she would *stop*.",
       "brief": "Без to."
      }
     ],
     "why": "would / wouldn't + глагол без to; If only = I wish, но с чувством.",
     "retry": {
      "q": "Оцени каждое утверждение.",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "If only и I wish значат одно и то же, но If only звучит сильнее.",
        "ok": true,
        "why": "Так и есть: грамматика одна, If only — эмоциональнее.",
        "brief": "If only — сильнее."
       },
       {
        "s": "«I wish you would be quiet» значит «Хоть бы ты помолчал».",
        "ok": true,
        "why": "Верно: хотим, чтобы человек изменил поведение.",
        "brief": "Хотим, чтобы помолчал."
       },
       {
        "s": "После I wish можно сказать won't: «I wish you won't do that».",
        "ok": false,
        "why": "После wish won't не бывает: I wish you *wouldn't* do that.",
        "brief": "Нужно wouldn't."
       },
       {
        "s": "«I wish it would stop raining» — правильное предложение о погоде.",
        "ok": true,
        "why": "Верно: про погоду тоже it would + глагол.",
        "brief": "Про погоду — тоже would."
       },
       {
        "s": "После would глагол получает -s: «I wish he would calls».",
        "ok": false,
        "why": "После would — без -s: I wish he would *call*.",
        "brief": "Без -s."
       }
      ],
      "why": "would / wouldn't + глагол без to; If only = I wish, но с чувством."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "I wish / If only + кто-то + would / wouldn't + глагол. Одно слово лишнее.",
   "items": [
    {
     "ru": "Ну хоть бы мой телефон перестал зависать!",
     "words": [
      "If",
      "only",
      "my",
      "phone",
      "would",
      "stop",
      "freezing"
     ],
     "extra": [
      "will"
     ],
     "answer": "If only my phone would stop freezing!",
     "alt": [],
     "why": "If only + my phone + *would* stop freezing.",
     "extraWhy": {
      "will": "После if only will не ставят — только would."
     },
     "wrong": [],
     "retry": {
      "ru": "Ну хоть бы интернет заработал!",
      "words": [
       "If",
       "only",
       "the",
       "internet",
       "would",
       "work"
      ],
      "extra": [
       "will"
      ],
      "answer": "If only the internet would work!",
      "alt": [],
      "why": "If only + the internet + *would* work.",
      "extraWhy": {
       "will": "После if only will не ставят — только would."
      },
      "wrong": []
     }
    },
    {
     "ru": "Хоть бы ты не трогал мои вещи.",
     "words": [
      "I",
      "wish",
      "you",
      "wouldn't",
      "touch",
      "my",
      "things"
     ],
     "extra": [
      "to"
     ],
     "answer": "I wish you wouldn't touch my things.",
     "alt": [],
     "why": "I wish + you + *wouldn't* touch — хотим, чтобы перестал.",
     "extraWhy": {
      "to": "После wouldn't глагол идёт без to."
     },
     "wrong": [],
     "retry": {
      "ru": "Хоть бы он не опаздывал в школу.",
      "words": [
       "I",
       "wish",
       "he",
       "wouldn't",
       "be",
       "late",
       "for",
       "school"
      ],
      "extra": [
       "to"
      ],
      "answer": "I wish he wouldn't be late for school.",
      "alt": [],
      "why": "I wish + he + *wouldn't* be late — хотим, чтобы перестал опаздывать.",
      "extraWhy": {
       "to": "После wouldn't глагол идёт без to."
      },
      "wrong": []
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "После wish / if only — would / wouldn't (не will / won't) + глагол без -s и без to.",
   "items": [
    {
     "s": "I wish you will turn off your phone.",
     "bad": 3,
     "fix": [
      "would"
     ],
     "why": "После wish — *would*: I wish you would turn off your phone.",
     "wrong": [
      {
       "a": [
        "wouldn't",
        "would not"
       ],
       "why": "Мы хотим, чтобы телефон *выключили*: нужно would."
      }
     ],
     "retry": {
      "s": "I wish my sister will stop singing.",
      "bad": 4,
      "fix": [
       "would"
      ],
      "why": "После wish — *would*: I wish my sister would stop singing.",
      "wrong": [
       {
        "a": [
         "wouldn't",
         "would not"
        ],
        "why": "Мы хотим, чтобы она *перестала* петь: would stop."
       }
      ]
     }
    },
    {
     "s": "If only he would calls me!",
     "bad": 4,
     "fix": [
      "call"
     ],
     "why": "После would — глагол без -s: would *call*.",
     "wrong": [
      {
       "a": [
        "to call",
        "called",
        "calling"
       ],
       "why": "После would — просто глагол: would *call*."
      }
     ],
     "retry": {
      "s": "I wish she would answers my questions.",
      "bad": 4,
      "fix": [
       "answer"
      ],
      "why": "После would — глагол без -s: would *answer*.",
      "wrong": [
       {
        "a": [
         "to answer",
         "answered",
         "answering"
        ],
        "why": "После would — просто глагол: would *answer*."
       }
      ]
     }
    },
    {
     "s": "I wish you won't leave your things everywhere.",
     "bad": 3,
     "fix": [
      "wouldn't",
      "would not"
     ],
     "why": "После wish — *wouldn't*, а не won't.",
     "wrong": [
      {
       "a": [
        "would",
        "don't"
       ],
       "why": "Хотим, чтобы человек *перестал* разбрасывать вещи: *wouldn't* leave."
      }
     ],
     "retry": {
      "s": "I wish Tom won't send me so many messages.",
      "bad": 3,
      "fix": [
       "wouldn't",
       "would not"
      ],
      "why": "После wish — *wouldn't*, а не won't.",
      "wrong": [
       {
        "a": [
         "would",
         "doesn't"
        ],
        "why": "Хотим, чтобы Том *перестал* присылать столько сообщений: *wouldn't* send."
       }
      ]
     }
    }
   ]
  }
 ]
};
