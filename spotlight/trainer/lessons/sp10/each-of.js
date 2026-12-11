/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-each-of",
 "grade": 10,
 "group": "10+",
 "module": "Module 5 · Holidays",
 "topic": "Determiners (every/each)",
 "title": "Each of us / every one of them",
 "memo": {
  "rule": "«Каждый *из*…» — это {o:each of}, {o:each one of} или {b:every one of}. Сказать {r:every of} нельзя. После *of* — *the / my / these* + мн. ч. или *us, you, them*. Глагол — как для одного.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{o:each of}\n{o:each one of}",
     "{o:Each of} the rooms {b:has} a view.\nИз каждого номера открывается вид."
    ],
    [
     "{b:every one of}",
     "{b:Every one of} my friends {b:likes} it.\nЭто нравится каждому из моих друзей."
    ],
    [
     "{r:every of}",
     "{r:так нельзя} — только *every one of*"
    ]
   ]
  },
  "tables": [
   {
    "title": "Что идёт после of",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "the / my / these\n+ мн. ч.",
      "each of {o:the} tourist{o:s}\nevery one of {o:my} cousin{o:s}\nкаждый из туристов, каждый из моих двоюродных братьев"
     ],
     [
      "us, you, them",
      "each of {o:us}, every one of {o:them}\nкаждый из нас, каждый из них\n(не we, не they)"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Every of the students got a prize.",
    "good": "Every one of the students got a prize.",
    "why": "Перед *of* у every обязательно *one*."
   },
   {
    "bad": "Each of the room has a TV.",
    "good": "Each of the rooms has a TV.",
    "why": "После *of the* — мн. ч."
   },
   {
    "bad": "Each of them have a ticket.",
    "good": "Each of them has a ticket.",
    "why": "Глагол — как для одного: *has*."
   }
  ],
  "remember": "{o:each (one) of} / {b:every one of} + the / my + *мн. ч.* или us / them + глагол *как для одного*.",
  "note": "Если их двое, говорят только *each of*: Each of my parents speaks French.",
  "examples": [
   {
    "en": "Each of the rooms has a balcony.",
    "ru": "В каждом из номеров есть балкон."
   },
   {
    "en": "Every one of my friends went abroad last summer.",
    "ru": "Каждый из моих друзей ездил за границу прошлым летом."
   },
   {
    "en": "The guide gave each of us a map.",
    "ru": "Гид дал каждому из нас карту."
   },
   {
    "en": "Each one of these photos tells a story.",
    "ru": "Каждая из этих фотографий рассказывает историю."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужное",
   "say": "Выбери вариант для пропуска.",
   "hint": "*each of / every one of* + the + мн. ч. или us / them. Глагол — как для одного. *every of* не бывает.",
   "items": [
    {
     "q": "___ the tourists got a free map.",
     "opts": [
      {
       "t": "Each of",
       "ok": true,
       "why": "Перед *the tourists* нужно *of*: *Each of the tourists*."
      },
      {
       "t": "Every of",
       "why": "*every* перед of без one не бывает: *Every one of* или *Each of*."
      },
      {
       "t": "Each",
       "why": "*each* без of — с ед. ч. без the: each tourist. Перед *the tourists* нужно *Each of*."
      }
     ],
     "retry": {
      "q": "___ my cousins can swim.",
      "opts": [
       {
        "t": "Every one of",
        "ok": true,
        "why": "Перед *my cousins* нужно *of*, а у every перед of — one: *Every one of*."
       },
       {
        "t": "Every of",
        "why": "*every* перед of без one не бывает: *Every one of*."
       },
       {
        "t": "Every",
        "why": "*every* без of — с ед. ч. без my: every cousin. Перед *my cousins* нужно *Every one of*."
       }
      ]
     }
    },
    {
     "q": "Each of the ___ has a sea view.",
     "opts": [
      {
       "t": "rooms",
       "ok": true,
       "why": "После *each of the* — мн. ч.: *each of the rooms*."
      },
      {
       "t": "room",
       "why": "После *of the* нужно мн. ч.: *each of the rooms* — «каждая из комнат»."
      }
     ],
     "retry": {
      "q": "Every one of the ___ was delicious.",
      "opts": [
       {
        "t": "cakes",
        "ok": true,
        "why": "После *every one of the* — мн. ч.: *every one of the cakes*."
       },
       {
        "t": "cake",
        "why": "После *of the* нужно мн. ч.: *every one of the cakes* — «каждое из пирожных»."
       }
      ]
     }
    },
    {
     "q": "Each of them ___ a backpack.",
     "opts": [
      {
       "t": "has",
       "ok": true,
       "why": "*each of them* — каждый (один) → *has*."
      },
      {
       "t": "have",
       "why": "Глагол относится к *each* — один → *has*, а не have."
      }
     ],
     "retry": {
      "q": "Every one of us ___ tired after the long flight.",
      "opts": [
       {
        "t": "was",
        "ok": true,
        "why": "*every one of us* — каждый (один) → *was*."
       },
       {
        "t": "were",
        "why": "Глагол относится к *every one* — один → *was*, а не were."
       }
      ]
     }
    },
    {
     "q": "The guide gave each of ___ a ticket.",
     "opts": [
      {
       "t": "us",
       "ok": true,
       "why": "После *of* — *us*: *each of us*."
      },
      {
       "t": "we",
       "why": "После *of* не ставят we. Нужно *us*: *each of us*."
      }
     ],
     "retry": {
      "q": "I sent a postcard to each of ___.",
      "opts": [
       {
        "t": "them",
        "ok": true,
        "why": "После *of* — *them*: *each of them*."
       },
       {
        "t": "they",
        "why": "После *of* не ставят they. Нужно *them*: *each of them*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "После *of the* — мн. ч.; после of — us / them; глагол — как для одного.",
   "items": [
    {
     "task": "В рассказе три ошибки. Нажми на неверные слова.",
     "text": "Our class spent a week in Scotland. Each of the room in our hostel had four beds. On the first day each of us were given a map. We climbed a mountain, and every one of they loved the view.",
     "ok": [
      10,
      24,
      36
     ],
     "notes": {
      "23": "*each of us* — верно: после of — us."
     },
     "why": "*each of the rooms* (мн. ч.), *each of us was* (как для одного), *every one of them* (после of — them).",
     "retry": {
      "task": "В рассказе три ошибки. Нажми на неверные слова.",
      "text": "We went on a boat trip last summer. Every one of the boat was full. Each of the guides speak three languages. Mum took a photo of each of we on the deck.",
      "ok": [
       12,
       19,
       29
      ],
      "notes": {
       "18": "*guides* — верно: после of the — мн. ч."
      },
      "why": "*every one of the boats* (мн. ч.), *each of the guides speaks* (как для одного), *each of us* (после of — us)."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши слово",
   "say": "Впиши глагол в нужной форме или переведи местоимение.",
   "hint": "Глагол относится к *each / every one* — один. После of — us, them.",
   "items": [
    {
     "q": "Each of the hotels ___ (have) a swimming pool.",
     "answers": [
      "has"
     ],
     "why": "*each of the hotels* — каждый (один) → *has*.",
     "wrong": [
      {
       "a": [
        "have"
       ],
       "why": "Глагол относится к *each* — один → *has*."
      }
     ],
     "other": "Глагол как для it.",
     "retry": {
      "q": "Every one of my friends ___ (have) a bike.",
      "answers": [
       "has"
      ],
      "why": "*every one of my friends* — каждый (один) → *has*.",
      "wrong": [
       {
        "a": [
         "have"
        ],
        "why": "Глагол относится к *every one* — один → *has*."
       }
      ],
      "other": "Глагол как для he."
     }
    },
    {
     "q": "Each one of these paintings ___ (be) over 300 years old.",
     "answers": [
      "is"
     ],
     "why": "*each one* — одна картина → *is*.",
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "Глагол относится к *each one* — один → *is*."
      }
     ],
     "other": "Глагол как для it.",
     "retry": {
      "q": "Each of the tickets ___ (cost) £20.",
      "answers": [
       "costs"
      ],
      "why": "*each of the tickets* — каждый (один) → *costs*.",
      "wrong": [
       {
        "a": [
         "cost"
        ],
        "why": "Глагол относится к *each* — один → *costs* (с -s)."
       }
      ],
      "other": "Глагол как для it: добавь -s."
     }
    },
    {
     "q": "The teacher gave each of ___ (мы) a certificate.",
     "answers": [
      "us"
     ],
     "why": "После *of* — *us*: *each of us*.",
     "wrong": [
      {
       "a": [
        "we"
       ],
       "why": "После *of* не ставят we. Нужно *us*."
      },
      {
       "a": [
        "our"
       ],
       "why": "*our* — «наш», за ним нужно существительное. «каждому из нас» — *each of us*."
      }
     ],
     "other": "Одно слово: «нас».",
     "retry": {
      "q": "Every one of ___ (они) passed the exam.",
      "answers": [
       "them"
      ],
      "why": "После *of* — *them*: *every one of them*.",
      "wrong": [
       {
        "a": [
         "they"
        ],
        "why": "После *of* не ставят they. Нужно *them*."
       },
       {
        "a": [
         "their"
        ],
        "why": "*their* — «их» (чей?), за ним нужно существительное. «каждый из них» — *every one of them*."
       }
      ],
      "other": "Одно слово: «них»."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Поход с кузенами",
   "hint": "*each of / every one of* + the / my + мн. ч. или you / us. *every of* не бывает. Глагол — как для одного.",
   "items": [
    {
     "names": [
      "Grace",
      "Owen"
     ],
     "scene": "Оуэн вернулся из похода с двоюродными братьями. Грейс расспрашивает его.",
     "lines": [
      {
       "who": 0,
       "t": "How was the camping trip with your cousins?"
      },
      {
       "who": 1,
       "t": "Brilliant! ___ my cousins brought a tent.",
       "opts": [
        {
         "t": "Each of",
         "ok": true,
         "why": "Перед *my cousins* нужно *of*: *Each of my cousins*."
        },
        {
         "t": "Each",
         "why": "*each* без of — с ед. ч. без my. Перед *my cousins* — *Each of*."
        }
       ]
      },
      {
       "who": 0,
       "t": "So did every one of ___ sleep in a tent?",
       "opts": [
        {
         "t": "you",
         "ok": true,
         "why": "После *of* — *you*: *every one of you*."
        },
        {
         "t": "your",
         "why": "*your* — «ваш», за ним нужно существительное. «каждый из вас» — *every one of you*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes. Every one of the tents ___ waterproof, luckily — it rained all night!",
       "opts": [
        {
         "t": "was",
         "ok": true,
         "why": "Глагол относится к *every one* — один → *was*."
        },
        {
         "t": "were",
         "why": "Глагол относится к *every one*, а не к tents → *was*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Ha! Did you have fun?"
      },
      {
       "who": 1,
       "t": "Lots! ___ the evenings ended with songs by the fire.",
       "opts": [
        {
         "t": "Every one of",
         "ok": true,
         "why": "Перед *the evenings* нужно *of*, а у every — one: *Every one of*."
        },
        {
         "t": "Every of",
         "why": "*every* перед of без one не бывает: *Every one of*."
        }
       ]
      }
     ],
     "why": "Each of my cousins, every one of you, every one of the tents was, Every one of the evenings.",
     "retry": {
      "names": [
       "Ruby",
       "Sam"
      ],
      "scene": "Сэм вернулся со школьной экскурсии в Йорк. Руби расспрашивает его.",
      "lines": [
       {
        "who": 0,
        "t": "How was your school trip to York?"
       },
       {
        "who": 1,
        "t": "Great! ___ the museums was free for students.",
        "opts": [
         {
          "t": "Each of",
          "ok": true,
          "why": "Перед *the museums* нужно *of*: *Each of the museums*."
         },
         {
          "t": "Each",
          "why": "*each* без of — с ед. ч. без the. Перед *the museums* — *Each of*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did each of ___ get a guidebook?",
        "opts": [
         {
          "t": "you",
          "ok": true,
          "why": "После *of* — *you*: *each of you*."
         },
         {
          "t": "your",
          "why": "*your* — «ваш», за ним нужно существительное. «каждый из вас» — *each of you*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, and every one of the guides ___ really friendly.",
        "opts": [
         {
          "t": "was",
          "ok": true,
          "why": "Глагол относится к *every one* — один → *was*."
         },
         {
          "t": "were",
          "why": "Глагол относится к *every one*, а не к guides → *was*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did anyone get lost?"
       },
       {
        "who": 1,
        "t": "No! ___ the students came back on time.",
        "opts": [
         {
          "t": "Every one of",
          "ok": true,
          "why": "Перед *the students* нужно *of*, а у every — one: *Every one of*."
         },
         {
          "t": "Every of",
          "why": "*every* перед of без one не бывает: *Every one of*."
         }
        ]
       }
      ],
      "why": "Each of the museums was, each of you, every one of the guides was, Every one of the students."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Верно или неверно?",
   "say": "Разложи сочетания по столбикам.",
   "hint": "*each (one) of / every one of* + the / my + мн. ч. или us / them. *every of* не бывает.",
   "items": [
    {
     "cols": [
      "Верно",
      "Неверно"
     ],
     "cards": [
      {
       "t": "each of the rooms",
       "c": 0,
       "why": "each of + the + мн. ч. — верно."
      },
      {
       "t": "every one of my friends",
       "c": 0,
       "why": "every one of + my + мн. ч. — верно."
      },
      {
       "t": "each one of us",
       "c": 0,
       "why": "each one of + us — верно."
      },
      {
       "t": "every of the hotels",
       "c": 1,
       "why": "*every* перед of без one не бывает: *every one of the hotels*."
      },
      {
       "t": "each of the room",
       "c": 1,
       "why": "После of the — мн. ч.: *each of the rooms*."
      },
      {
       "t": "each of we",
       "c": 1,
       "why": "После of — us: *each of us*."
      }
     ],
     "why": "each (one) of / every one of + the / my + мн. ч. или us / them.",
     "retry": {
      "cols": [
       "Верно",
       "Неверно"
      ],
      "cards": [
       {
        "t": "each of them",
        "c": 0,
        "why": "each of + them — верно."
       },
       {
        "t": "every one of the guides",
        "c": 0,
        "why": "every one of + the + мн. ч. — верно."
       },
       {
        "t": "each one of the photos",
        "c": 0,
        "why": "each one of + the + мн. ч. — верно."
       },
       {
        "t": "every of my cousins",
        "c": 1,
        "why": "*every* перед of без one не бывает: *every one of my cousins*."
       },
       {
        "t": "every one of the city",
        "c": 1,
        "why": "После of the — мн. ч.: *every one of the cities*."
       },
       {
        "t": "each of they",
        "c": 1,
        "why": "После of — them: *each of them*."
       }
      ],
      "why": "each (one) of / every one of + the / my + мн. ч. или us / them."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши предложение по подсказке.",
   "hint": "После *of the* — мн. ч., глагол — как для одного. У every перед of — *one*.",
   "items": [
    {
     "src": "All the rooms have a sea view.",
     "task": "Скажи с Each of: Each of …",
     "answers": [
      "Each of the rooms has a sea view.",
      "Each one of the rooms has a sea view."
     ],
     "why": "*Each of the rooms* — мн. ч. после of, глагол как для одного: *has*.",
     "wrong": [
      {
       "a": [
        "Each of the rooms have a sea view."
       ],
       "why": "Глагол относится к *each* — один → *has*."
      },
      {
       "a": [
        "Each of the room has a sea view.",
        "Each of the room have a sea view."
       ],
       "why": "После *of the* — мн. ч.: *rooms*."
      }
     ],
     "other": "Each of the rooms + глагол для одного …",
     "retry": {
      "src": "All my friends like football.",
      "task": "Скажи с Every one of: Every one of …",
      "answers": [
       "Every one of my friends likes football."
      ],
      "why": "*Every one of my friends* — мн. ч. после of, глагол как для одного: *likes*.",
      "wrong": [
       {
        "a": [
         "Every one of my friends like football."
        ],
        "why": "Глагол относится к *every one* — один → *likes*."
       },
       {
        "a": [
         "Every of my friends likes football.",
         "Every of my friends like football."
        ],
        "why": "*every* перед of без one не бывает: *Every one of*."
       },
       {
        "a": [
         "Every one of my friend likes football."
        ],
        "why": "После *of my* — мн. ч.: *friends*."
       }
      ],
      "other": "Every one of my friends + глагол для одного …"
     }
    },
    {
     "src": "Every student got a prize.",
     "task": "Скажи с every one of the students: Every one of …",
     "answers": [
      "Every one of the students got a prize."
     ],
     "why": "*every student* = *every one of the students*.",
     "wrong": [
      {
       "a": [
        "Every of the students got a prize."
       ],
       "why": "*every* перед of без one не бывает: *Every one of*."
      },
      {
       "a": [
        "Every one of the student got a prize."
       ],
       "why": "После *of the* — мн. ч.: *students*."
      }
     ],
     "other": "Every one of the students …",
     "retry": {
      "src": "Each passenger showed a ticket.",
      "task": "Скажи с each of the passengers: Each of …",
      "answers": [
       "Each of the passengers showed a ticket.",
       "Each one of the passengers showed a ticket."
      ],
      "why": "*each passenger* = *each of the passengers*.",
      "wrong": [
       {
        "a": [
         "Each of the passenger showed a ticket."
        ],
        "why": "После *of the* — мн. ч.: *passengers*."
       },
       {
        "a": [
         "Each the passengers showed a ticket."
        ],
        "why": "Перед *the passengers* нужно *of*: *Each of*."
       }
      ],
      "other": "Each of the passengers …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*every of* не бывает; после of — us / them, а не we / they.",
   "items": [
    {
     "q": "Какое сочетание составлено неверно?",
     "cards": [
      {
       "t": "every of the hotels",
       "ok": true,
       "why": "*every* перед of без one не бывает: *every one of the hotels*. Эта карточка лишняя."
      },
      {
       "t": "every one of the hotels",
       "why": "every one of + the + мн. ч. Верно."
      },
      {
       "t": "each of the hotels",
       "why": "each of + the + мн. ч. Верно."
      },
      {
       "t": "each one of the hotels",
       "why": "each one of + the + мн. ч. Верно."
      },
      {
       "t": "each hotel",
       "why": "each + ед. ч. без of. Верно."
      }
     ],
     "why": "Можно each of, each one of, every one of, но не *every of*.",
     "retry": {
      "q": "Какое сочетание составлено неверно?",
      "cards": [
       {
        "t": "each of we",
        "ok": true,
        "why": "После of — us: *each of us*. Эта карточка лишняя."
       },
       {
        "t": "each of us",
        "why": "each of + us. Верно."
       },
       {
        "t": "every one of us",
        "why": "every one of + us. Верно."
       },
       {
        "t": "each one of them",
        "why": "each one of + them. Верно."
       },
       {
        "t": "every one of them",
        "why": "every one of + them. Верно."
       }
      ],
      "why": "После of — us / them, а не we / they."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильное.",
   "hint": "После *of the* — мн. ч.; глагол — как для одного; после of — us, them.",
   "items": [
    {
     "s": "Each of the guest gets a free breakfast.",
     "bad": 3,
     "fix": [
      "guests"
     ],
     "why": "После *of the* — мн. ч.: *each of the guests*.",
     "wrong": [
      {
       "a": [
        "guestes"
       ],
       "why": "Мн. ч. от guest — *guests*."
      }
     ],
     "pick": {
      "4": "*gets* — верно: глагол как для одного. Ошибка — в существительном после of the."
     },
     "retry": {
      "s": "Every one of the museum is closed today.",
      "bad": 4,
      "fix": [
       "museums"
      ],
      "why": "После *of the* — мн. ч.: *every one of the museums*.",
      "wrong": [
       {
        "a": [
         "museumes"
        ],
        "why": "Мн. ч. от museum — *museums*."
       }
      ],
      "pick": {
       "5": "*is* — верно: глагол как для одного. Ошибка — в существительном после of the."
      }
     }
    },
    {
     "s": "Each of the boys have his own room.",
     "bad": 4,
     "fix": [
      "has"
     ],
     "why": "Глагол относится к *each* — один → *has*.",
     "wrong": [
      {
       "a": [
        "haves"
       ],
       "why": "Для одного у have особая форма — *has*."
      }
     ],
     "pick": {
      "3": "*boys* — верно: после of the — мн. ч. Ошибка — в глаголе."
     },
     "retry": {
      "s": "Every one of my friends want to come to the party.",
      "bad": 5,
      "fix": [
       "wants"
      ],
      "why": "Глагол относится к *every one* — один → *wants*.",
      "wrong": [
       {
        "a": [
         "wanting"
        ],
        "why": "После every one of нужен глагол как для одного: *wants*."
       }
      ],
      "pick": {
       "4": "*friends* — верно: после of my — мн. ч. Ошибка — в глаголе."
      }
     }
    },
    {
     "s": "Mr Ford gave each of we a map.",
     "bad": 5,
     "fix": [
      "us"
     ],
     "why": "После *of* — *us*: *each of us*.",
     "wrong": [
      {
       "a": [
        "our"
       ],
       "why": "*our* — «наш», за ним нужно существительное. «каждому из нас» — *each of us*."
      }
     ],
     "pick": {
      "0": "*Mr Ford* на месте. Ошибка — в местоимении после of."
     },
     "retry": {
      "s": "We bought presents for every one of they.",
      "bad": 7,
      "fix": [
       "them"
      ],
      "why": "После *of* — *them*: *every one of them*.",
      "wrong": [
       {
        "a": [
         "their"
        ],
        "why": "*their* — «их» (чей?), за ним нужно существительное. «каждому из них» — *every one of them*."
       }
      ],
      "pick": {
       "0": "*We* на месте. Ошибка — в местоимении после of."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь: one после every? мн. ч. после of the? us / them? глагол как для одного?",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Each of the rooms has a TV.",
       "ok": true,
       "why": "Всё верно: each of + the rooms + has.",
       "brief": "each of the rooms has."
      },
      {
       "s": "Every of my friends came to the party.",
       "ok": false,
       "why": "*every* перед of без one не бывает: *Every one of my friends came…*",
       "brief": "every one of."
      },
      {
       "s": "Each one of us was tired.",
       "ok": true,
       "why": "Всё верно: each one of + us + was.",
       "brief": "each one of us was."
      },
      {
       "s": "Each of the tourist got a map.",
       "ok": false,
       "why": "После *of the* — мн. ч.: *Each of the tourists got a map*.",
       "brief": "of the + мн. ч."
      },
      {
       "s": "Every one of them speaks English.",
       "ok": true,
       "why": "Всё верно: every one of + them + speaks.",
       "brief": "every one of them speaks."
      },
      {
       "s": "Each of the shops close at six.",
       "ok": false,
       "why": "Глагол относится к *each* — один: *Each of the shops closes at six*.",
       "brief": "each of … closes."
      }
     ],
     "why": "each (one) of / every one of + the + мн. ч. или us / them + глагол как для одного.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Every one of the guides was friendly.",
        "ok": true,
        "why": "Всё верно: every one of + the guides + was.",
        "brief": "every one of … was."
       },
       {
        "s": "Each of they has a ticket.",
        "ok": false,
        "why": "После of — them: *Each of them has a ticket*.",
        "brief": "each of them."
       },
       {
        "s": "Each of my parents speaks French.",
        "ok": true,
        "why": "Всё верно: родителей двое — each of; глагол speaks.",
        "brief": "Двое — each of."
       },
       {
        "s": "Every of the buses was late.",
        "ok": false,
        "why": "*every* перед of без one не бывает: *Every one of the buses was late*.",
        "brief": "every one of."
       },
       {
        "s": "Each one of the photos is beautiful.",
        "ok": true,
        "why": "Всё верно: each one of + the photos + is.",
        "brief": "each one of … is."
       },
       {
        "s": "Every one of the cake was delicious.",
        "ok": false,
        "why": "После *of the* — мн. ч.: *Every one of the cakes was delicious*.",
        "brief": "of the + мн. ч."
       }
      ],
      "why": "each (one) of / every one of + the + мн. ч. или us / them + глагол как для одного."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "После of — us / them и мн. ч.; глагол — как для одного.",
   "items": [
    {
     "ru": "Каждый из нас получил карту.",
     "words": [
      "Each",
      "of",
      "us",
      "got",
      "a",
      "map"
     ],
     "extra": [
      "we"
     ],
     "answer": "Each of us got a map.",
     "why": "После of — *us*: *each of us*.",
     "extraWhy": {
      "we": "После *of* — *us*, а не we."
     },
     "wrong": [],
     "retry": {
      "ru": "Каждый из них говорит по-английски.",
      "words": [
       "Each",
       "of",
       "them",
       "speaks",
       "English"
      ],
      "extra": [
       "they"
      ],
      "answer": "Each of them speaks English.",
      "why": "После of — *them*; глагол как для одного: *speaks*.",
      "extraWhy": {
       "they": "После *of* — *them*, а не they."
      },
      "wrong": []
     }
    },
    {
     "ru": "Каждый из моих друзей ездил за границу.",
     "words": [
      "Every",
      "one",
      "of",
      "my",
      "friends",
      "went",
      "abroad"
     ],
     "extra": [
      "friend"
     ],
     "answer": "Every one of my friends went abroad.",
     "why": "*Every one of* + my + мн. ч.",
     "extraWhy": {
      "friend": "После *of my* — мн. ч.: *friends*."
     },
     "wrong": [],
     "retry": {
      "ru": "Каждая из комнат была чистой.",
      "words": [
       "Each",
       "of",
       "the",
       "rooms",
       "was",
       "clean"
      ],
      "extra": [
       "were"
      ],
      "answer": "Each of the rooms was clean.",
      "why": "*Each of the rooms* + глагол как для одного: *was*.",
      "extraWhy": {
       "were": "Глагол относится к *each* — один → *was*."
      },
      "wrong": []
     }
    }
   ]
  }
 ]
};
