/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-passive-special",
 "grade": 10,
 "group": "10+",
 "module": "Module 7 · Let's have fun",
 "topic": "Passive Voice",
 "title": "Пассив: I was given a ticket; It suits me; He got hurt",
 "memo": {
  "rule": "Три особых случая: у глаголов с *двумя дополнениями* (give, send, offer…) пассив можно начать с человека или с вещи; у некоторых глаголов пассива *нет вовсе*; вместо *be* иногда говорят *get*.",
  "table": {
   "title": "Два дополнения: give, send, offer, show, lend, tell…",
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "Актив",
     "They {b:gave} {o:Kate} {g:a prize}.\nКейт дали приз."
    ],
    [
     "Пассив с человека\n(так чаще)",
     "{o:Kate} {b:was given} {g:a prize}.\nКейт дали приз."
    ],
    [
     "Пассив с вещи",
     "{g:A prize} {b:was given} {p:to} {o:Kate}.\nПриз вручили Кейт."
    ]
   ]
  },
  "tables": [
   {
    "title": "Пассива нет",
    "head": [
     "Глаголы",
     "Пример"
    ],
    "rows": [
     [
      "без «кого? что?»:\n*happen, take place, arrive, come, disappear*",
      "The concert {g:took place} in the park.\nКонцерт прошёл в парке.\n(не {r:was taken place})"
     ],
     [
      "*have* (= иметь), *fit, suit, resemble, lack*",
      "This hat {g:suits} you.\nЭта шляпа тебе идёт.\n(не {r:is suited})"
     ]
    ]
   },
   {
    "title": "get вместо be",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{b:be} + V3",
      "обычный пассив:\nThe window {b:was broken}.\nОкно разбили."
     ],
     [
      "{p:get} + V3",
      "случилось *неожиданно*, само собой:\nHe {p:got hurt} in the match.\nОн получил травму в матче."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "The accident was happened at night.",
    "good": "The accident happened at night.",
    "why": "У *happen* пассива нет."
   },
   {
    "bad": "To Kate was given a prize.",
    "good": "Kate was given a prize.",
    "why": "Начинаем с человека, без to: *Kate was given*."
   },
   {
    "bad": "These shoes are fitted me.",
    "good": "These shoes fit me.",
    "why": "*fit* — без пассива."
   }
  ],
  "remember": "{r:Без пассива}: глаголы без «кого? что?» ({r:happen, take place, arrive, disappear}) и глаголы-состояния {r:have, fit, suit, resemble, lack}.",
  "note": "С get часто говорят: get hurt (пораниться), get lost (потеряться), get stuck (застрять), get broken (сломаться).",
  "examples": [
   {
    "en": "The winner was given two tickets to a concert.",
    "ru": "Победителю дали два билета на концерт."
   },
   {
    "en": "We were shown the theatre's old costumes.",
    "ru": "Нам показали старые костюмы театра."
   },
   {
    "en": "The film star arrived at eight o'clock.",
    "ru": "Кинозвезда приехала в восемь часов."
   },
   {
    "en": "My little brother got lost at the theme park.",
    "ru": "Мой младший брат потерялся в парке развлечений."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "say": "Выбери вариант, который подходит в пропуск.",
   "hint": "Give, send, offer, show, lend: *Kate was given a prize* / *A prize was given to Kate*. Без пассива: happen, take place, arrive, disappear, fit, suit, resemble. *get* + V3 — случилось неожиданно.",
   "items": [
    {
     "q": "The music festival ___ in July.",
     "opts": [
      {
       "t": "took place",
       "ok": true,
       "why": "*take place* — без пассива: took place."
      },
      {
       "t": "was taken place",
       "why": "У *take place* пассива нет: «состояться» — это не то, что делают с чем-то. Правильно: *took place*."
      },
      {
       "t": "is taken place",
       "why": "У *take place* пассива нет. Правильно: *took place*."
      }
     ],
     "retry": {
      "q": "Something strange ___ at the theatre last night.",
      "opts": [
       {
        "t": "happened",
        "ok": true,
        "why": "*happen* — без пассива: happened."
       },
       {
        "t": "was happened",
        "why": "У *happen* пассива нет. Правильно: *happened*."
       },
       {
        "t": "has been happened",
        "why": "У *happen* пассива нет. А last night — прошлое: *happened*."
       }
      ]
     }
    },
    {
     "q": "These new trainers ___ me perfectly.",
     "opts": [
      {
       "t": "fit",
       "ok": true,
       "why": "*fit* — «быть впору», без пассива: fit."
      },
      {
       "t": "are fitted",
       "why": "У *fit* в значении «быть впору» пассива нет. Правильно: *fit*."
      },
      {
       "t": "are fit",
       "why": "*are fit* — «в хорошей форме». «Впору» — *fit* без be."
      }
     ],
     "retry": {
      "q": "That colour really ___ you!",
      "opts": [
       {
        "t": "suits",
        "ok": true,
        "why": "*suit* — «идти, быть к лицу», без пассива: suits."
       },
       {
        "t": "is suited",
        "why": "У *suit* в значении «идти» пассива нет. Правильно: *suits*."
       },
       {
        "t": "is suiting",
        "why": "*suit* — глагол состояния, без -ing: *suits*."
       }
      ]
     }
    },
    {
     "q": "During the match, two players ___.",
     "opts": [
      {
       "t": "got hurt",
       "ok": true,
       "why": "Случилось неожиданно: *get* + V3 — got hurt."
      },
      {
       "t": "got hurted",
       "why": "V3 от hurt — тоже *hurt*: got hurt."
      },
      {
       "t": "got hurting",
       "why": "После get здесь нужен V3: *got hurt*."
      }
     ],
     "retry": {
      "q": "We ___ in the old town and missed the show.",
      "opts": [
       {
        "t": "got lost",
        "ok": true,
        "why": "Случилось неожиданно: *get* + V3 — got lost."
       },
       {
        "t": "got lose",
        "why": "После get здесь нужен V3: *got lost*."
       },
       {
        "t": "got losing",
        "why": "После get здесь нужен V3: *got lost*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Два дополнения — два пассива",
   "say": "Перепиши в пассиве так, как сказано в задании.",
   "hint": "Два дополнения: начинаем с человека — *Kate was given a prize* (без to); начинаем с вещи — *A prize was given to Kate* (с to).",
   "items": [
    {
     "src": "They gave the winner a big prize.",
     "task": "Начни с человека: The winner …",
     "answers": [
      "The winner was given a big prize."
     ],
     "why": "Начинаем с человека: *The winner was given* a big prize (без to).",
     "wrong": [
      {
       "a": [
        "The winner was given to a big prize."
       ],
       "why": "to здесь не нужен: The winner was given *a big prize*."
      },
      {
       "a": [
        "The winner gave a big prize."
       ],
       "why": "Получилось, что победитель сам дал приз. А дали ему: *was given*."
      },
      {
       "a": [
        "The winner was gave a big prize."
       ],
       "why": "После was — V3: *given*."
      }
     ],
     "other": "The winner was given …",
     "retry": {
      "src": "They sent every student an invitation.",
      "task": "Начни с человека: Every student …",
      "answers": [
       "Every student was sent an invitation."
      ],
      "why": "Начинаем с человека: *Every student was sent* an invitation (без to).",
      "wrong": [
       {
        "a": [
         "Every student was sent to an invitation."
        ],
        "why": "to здесь не нужен: was sent *an invitation*."
       },
       {
        "a": [
         "Every student sent an invitation."
        ],
        "why": "Получилось, что каждый ученик сам отправил приглашение. А отправили ему: *was sent*."
       },
       {
        "a": [
         "Every student were sent an invitation."
        ],
        "why": "Every student — один: *was sent*."
       }
      ],
      "other": "Every student was sent …"
     }
    },
    {
     "src": "They gave the winner a big prize.",
     "task": "Теперь начни с вещи: A big prize …",
     "answers": [
      "A big prize was given to the winner."
     ],
     "why": "Начинаем с вещи — перед человеком нужен *to*: was given *to* the winner.",
     "wrong": [
      {
       "a": [
        "A big prize was given the winner."
       ],
       "why": "Если начали с вещи, перед человеком нужен *to*: given *to* the winner."
      },
      {
       "a": [
        "A big prize was given to the winner by them."
       ],
       "why": "*by them* — лишнее: неважно, кто вручил."
      },
      {
       "a": [
        "A big prize gave to the winner."
       ],
       "why": "Приз сам ничего не давал — нужно be + V3: *was given*."
      }
     ],
     "other": "A big prize was given to …",
     "retry": {
      "src": "They showed the visitors the old costumes.",
      "task": "Начни с вещи: The old costumes …",
      "answers": [
       "The old costumes were shown to the visitors."
      ],
      "why": "Начинаем с вещи — перед людьми нужен *to*: were shown *to* the visitors.",
      "wrong": [
       {
        "a": [
         "The old costumes were shown the visitors."
        ],
        "why": "Если начали с вещи, перед людьми нужен *to*: shown *to* the visitors."
       },
       {
        "a": [
         "The old costumes was shown to the visitors."
        ],
        "why": "costumes — много: *were shown*."
       },
       {
        "a": [
         "The old costumes were shown to the visitors by them."
        ],
        "why": "*by them* — лишнее: неважно, кто показал."
       }
      ],
      "other": "The old costumes were shown to …"
     }
    },
    {
     "src": "Someone offered Tom a part in the school play.",
     "task": "Начни с человека: Tom …",
     "answers": [
      "Tom was offered a part in the school play."
     ],
     "why": "Начинаем с человека: *Tom was offered* a part.",
     "wrong": [
      {
       "a": [
        "Tom was offered a part in the school play by someone."
       ],
       "why": "*by someone* — лишнее: неизвестно, кто, — не называем."
      },
      {
       "a": [
        "Tom offered a part in the school play."
       ],
       "why": "Получилось, что Том сам предложил роль. А предложили ему: *was offered*."
      },
      {
       "a": [
        "Tom was offered to a part in the school play."
       ],
       "why": "to здесь не нужен: was offered *a part*."
      }
     ],
     "other": "Tom was offered …",
     "retry": {
      "src": "They lent us their tent for the festival.",
      "task": "Начни с человека: We …",
      "answers": [
       "We were lent their tent for the festival."
      ],
      "why": "Начинаем с человека: *We were lent* their tent.",
      "wrong": [
       {
        "a": [
         "Us were lent their tent for the festival."
        ],
        "why": "В начале предложения — *we*, а не us: We were lent…"
       },
       {
        "a": [
         "We was lent their tent for the festival."
        ],
        "why": "We — *were*: We were lent."
       },
       {
        "a": [
         "We were lended their tent for the festival."
        ],
        "why": "V3 от lend — *lent*."
       }
      ],
      "other": "We were lent …"
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Бывает ли пассив?",
   "say": "Разложи глаголы по столбикам.",
   "hint": "Без пассива: глаголы без «кого? что?» (happen, take place, arrive, come, disappear) и глаголы-состояния have (= иметь), fit, suit, resemble, lack.",
   "items": [
    {
     "cols": [
      "Пассив бывает",
      "Пассива нет"
     ],
     "cards": [
      {
       "t": "give",
       "c": 0,
       "why": "give кому-то что-то: I was given a ticket."
      },
      {
       "t": "send",
       "c": 0,
       "why": "send кому-то что-то: We were sent an invitation."
      },
      {
       "t": "build",
       "c": 0,
       "why": "build что-то: The theatre was built in 1900."
      },
      {
       "t": "happen",
       "c": 1,
       "why": "happen — «случиться», после него нет «кого? что?»: пассива нет."
      },
      {
       "t": "arrive",
       "c": 1,
       "why": "arrive — «приехать», после него нет «кого? что?»: пассива нет."
      },
      {
       "t": "fit",
       "c": 1,
       "why": "fit — «быть впору»: The jeans fit me. Пассива нет."
      },
      {
       "t": "resemble",
       "c": 1,
       "why": "resemble — «быть похожим»: пассива нет."
      },
      {
       "t": "disappear",
       "c": 1,
       "why": "disappear — «исчезнуть», нет «кого? что?»: пассива нет."
      }
     ],
     "why": "Пассив — у глаголов с «кого? что?»: give, send, build. Без пассива: happen, arrive, disappear, fit, resemble.",
     "retry": {
      "cols": [
       "Пассив бывает",
       "Пассива нет"
      ],
      "cards": [
       {
        "t": "offer",
        "c": 0,
        "why": "offer кому-то что-то: She was offered a part."
       },
       {
        "t": "show",
        "c": 0,
        "why": "show кому-то что-то: We were shown the stage."
       },
       {
        "t": "write",
        "c": 0,
        "why": "write что-то: The novel was written in 1910."
       },
       {
        "t": "take place",
        "c": 1,
        "why": "take place — «состояться»: пассива нет."
       },
       {
        "t": "come",
        "c": 1,
        "why": "come — «прийти», нет «кого? что?»: пассива нет."
       },
       {
        "t": "suit",
        "c": 1,
        "why": "suit — «идти, быть к лицу»: пассива нет."
       },
       {
        "t": "have (= иметь)",
        "c": 1,
        "why": "have в значении «иметь»: пассива нет."
       },
       {
        "t": "lack",
        "c": 1,
        "why": "lack — «не хватать»: пассива нет."
       }
      ],
      "why": "Пассив — у глаголов с «кого? что?»: offer, show, write. Без пассива: take place, come, suit, have, lack."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Конкурс талантов",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "Give, send, offer, show, lend: *Kate was given a prize* / *A prize was given to Kate*. Без пассива: happen, take place, arrive, disappear, fit, suit, resemble. *get* + V3 — случилось неожиданно.",
   "items": [
    {
     "names": [
      "Kate",
      "Tom"
     ],
     "scene": "Кейт рассказывает Тому о школьном конкурсе талантов.",
     "lines": [
      {
       "who": 0,
       "t": "Tom, guess what! I ___ a prize at the talent show!",
       "opts": [
        {
         "t": "was given",
         "ok": true,
         "why": "Приз дали Кейт — пассив с человека: *I was given*."
        },
        {
         "t": "gave",
         "why": "Получилось «я дала приз». А приз дали тебе: *was given*."
        },
        {
         "t": "was gave",
         "why": "После was — V3: *given*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Wow! Well done! And the other dancers?"
      },
      {
       "who": 0,
       "t": "T-shirts ___ to all of them.",
       "opts": [
        {
         "t": "were sent",
         "ok": true,
         "why": "Начали с вещи — перед людьми to: T-shirts *were sent to*…"
        },
        {
         "t": "sent",
         "why": "Футболки сами ничего не отправляли — нужен пассив: *were sent*."
        },
        {
         "t": "were send",
         "why": "После were — V3: *sent*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Cool. Did anything funny happen?"
      },
      {
       "who": 0,
       "t": "Yes! Jack ___ off the stage!",
       "opts": [
        {
         "t": "fell",
         "ok": true,
         "why": "*fall* — без пассива: Jack *fell*."
        },
        {
         "t": "was fallen",
         "why": "У *fall* пассива нет. Правильно: *fell*."
        },
        {
         "t": "was fell",
         "why": "У *fall* пассива нет. Правильно: *fell*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh no! Did he ___?",
       "opts": [
        {
         "t": "get hurt",
         "ok": true,
         "why": "Случилось неожиданно — *get* + V3. После did — get: *get hurt*."
        },
        {
         "t": "get hurted",
         "why": "V3 от hurt — тоже *hurt*: get hurt."
        },
        {
         "t": "got hurt",
         "why": "После did глагол в начальной форме: Did he *get* hurt?"
        }
       ]
      }
     ],
     "why": "I was given a prize — пассив с человека. fall — без пассива. get hurt — случилось неожиданно.",
     "retry": {
      "names": [
       "Sam",
       "Mia"
      ],
      "scene": "Сэм вернулся с музыкального фестиваля и рассказывает о нём Мие.",
      "lines": [
       {
        "who": 0,
        "t": "Mia, we ___ free tickets to the festival!",
        "opts": [
         {
          "t": "were given",
          "ok": true,
          "why": "Билеты дали нам — пассив с человека: *we were given*."
         },
         {
          "t": "gave",
          "why": "Получилось «мы дали билеты». А билеты дали вам: *were given*."
         },
         {
          "t": "were gave",
          "why": "После were — V3: *given*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Lucky you! Was it fun?"
       },
       {
        "who": 0,
        "t": "Yes, but on the first day my little brother ___ in the crowd.",
        "opts": [
         {
          "t": "got lost",
          "ok": true,
          "why": "Случилось неожиданно: *get* + V3 — got lost."
         },
         {
          "t": "got lose",
          "why": "После got — V3: *lost*."
         },
         {
          "t": "got losing",
          "why": "После got здесь нужен V3: *lost*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Oh no! What ___ then?",
        "opts": [
         {
          "t": "happened",
          "ok": true,
          "why": "*happen* — без пассива: What *happened*?"
         },
         {
          "t": "was happened",
          "why": "У *happen* пассива нет. Правильно: *happened*."
         },
         {
          "t": "is happened",
          "why": "У *happen* пассива нет, а речь о прошлом: *happened*."
         }
        ]
       },
       {
        "who": 0,
        "t": "A police officer found him. And he ___ a free ice cream!",
        "opts": [
         {
          "t": "was offered",
          "ok": true,
          "why": "Мороженое предложили ему — пассив с человека: *he was offered*."
         },
         {
          "t": "offered",
          "why": "Получилось «он предложил». А предложили ему: *was offered*."
         },
         {
          "t": "was offer",
          "why": "После was — V3: *offered*."
         }
        ]
       }
      ],
      "why": "We were given, he was offered — пассив с человека. happen — без пассива. get lost — случилось неожиданно."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Глаголы без пассива",
   "hint": "Без пассива: глаголы без «кого? что?» (happen, take place, arrive, come, disappear) и глаголы-состояния have (= иметь), fit, suit, resemble, lack.",
   "items": [
    {
     "task": "Нажми на все глаголы, у которых не бывает пассива.",
     "text": "Last summer our band went to a music festival. We were given free tickets. The festival took place in a big park, and lots of people came. My new jacket really suited me. Sadly, it disappeared on the second day!",
     "ok": [
      4,
      16,
      26,
      31,
      35
     ],
     "notes": {
      "17": "take place — отмечать нужно глагол took.",
      "11": "give — пассив бывает: We were given tickets.",
      "10": "were given — это пассив, значит у give он бывает."
     },
     "why": "Без пассива: went, took place, came, suited, disappeared. У give пассив бывает: were given.",
     "retry": {
      "task": "Нажми на все глаголы, у которых не бывает пассива.",
      "text": "Our school trip to London happened in May. We arrived at the hotel very late. Each of us was given a map of the city. My cousin resembles our grandma a lot. Sadly, my phone disappeared on the first day.",
      "ok": [
       5,
       9,
       27,
       35
      ],
      "notes": {
       "19": "give — пассив бывает: was given a map.",
       "18": "was given — это пассив, значит у give он бывает."
      },
      "why": "Без пассива: happened, arrived, resembles, disappeared. У give пассив бывает: was given."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Впиши глагол из скобок в правильной форме. Подумай: бывает ли у него пассив?",
   "hint": "Give, send, offer, show, lend: *Kate was given a prize* / *A prize was given to Kate*. Без пассива: happen, take place, arrive, disappear, fit, suit, resemble. *get* + V3 — случилось неожиданно.",
   "items": [
    {
     "q": "Last summer my little brother ___ (get / lose) in London.",
     "answers": [
      "got lost"
     ],
     "why": "Случилось неожиданно, в прошлом: *got lost*.",
     "wrong": [
      {
       "a": [
        "get lost",
        "gets lost"
       ],
       "why": "Last summer — прошлое: *got lost*."
      },
      {
       "a": [
        "got lose",
        "got losed",
        "got losted"
       ],
       "why": "После got — V3: *lost*."
      }
     ],
     "other": "get в нужном времени + V3.",
     "retry": {
      "q": "Two players ___ (get / hurt) during yesterday's match.",
      "answers": [
       "got hurt"
      ],
      "why": "Случилось неожиданно, вчера: *got hurt*.",
      "wrong": [
       {
        "a": [
         "get hurt",
         "gets hurt"
        ],
        "why": "yesterday — прошлое: *got hurt*."
       },
       {
        "a": [
         "got hurted",
         "got hurting"
        ],
        "why": "V3 от hurt — тоже *hurt*: got hurt."
       }
      ],
      "other": "get в нужном времени + V3."
     }
    },
    {
     "q": "Every visitor ___ (give) a free programme yesterday.",
     "answers": [
      "was given"
     ],
     "why": "Программку дали посетителю — пассив с человека: *was given*.",
     "wrong": [
      {
       "a": [
        "gave"
       ],
       "why": "Получилось «посетитель дал». А дали ему: *was given*."
      },
      {
       "a": [
        "were given"
       ],
       "why": "Every visitor — один: *was given*."
      },
      {
       "a": [
        "was gave"
       ],
       "why": "После was — V3: *given*."
      },
      {
       "a": [
        "is given"
       ],
       "why": "yesterday — прошлое: *was given*."
      }
     ],
     "other": "was/were + V3. Every visitor — один, yesterday — прошлое.",
     "retry": {
      "q": "Yesterday we ___ (show) the stage and the old costumes.",
      "answers": [
       "were shown"
      ],
      "why": "Сцену показали нам — пассив с человека: *were shown*.",
      "wrong": [
       {
        "a": [
         "showed"
        ],
        "why": "Получилось «мы показали». А показали нам: *were shown*."
       },
       {
        "a": [
         "was shown"
        ],
        "why": "We — *were shown*."
       },
       {
        "a": [
         "are shown"
        ],
        "why": "Yesterday — прошлое: *were shown*."
       }
      ],
      "other": "was/were + V3. We — were."
     }
    },
    {
     "q": "The singer ___ (arrive) at the concert hall an hour late.",
     "answers": [
      "arrived"
     ],
     "why": "*arrive* — без пассива: arrived.",
     "wrong": [
      {
       "a": [
        "was arrived",
        "has been arrived",
        "is arrived"
       ],
       "why": "У *arrive* пассива нет. Правильно: *arrived*."
      }
     ],
     "other": "arrive — без пассива, прошлое: arrived.",
     "retry": {
      "q": "The magician ___ (disappear) in a cloud of smoke!",
      "answers": [
       "disappeared"
      ],
      "why": "*disappear* — без пассива: disappeared.",
      "wrong": [
       {
        "a": [
         "was disappeared",
         "has been disappeared",
         "is disappeared"
        ],
        "why": "У *disappear* пассива нет. Правильно: *disappeared*."
       }
      ],
      "other": "disappear — без пассива, прошлое: disappeared."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Реши, правильно ли составлено каждое предложение.",
   "hint": "Give, send, offer, show, lend: *Kate was given a prize* / *A prize was given to Kate*. Без пассива: happen, take place, arrive, disappear, fit, suit, resemble. *get* + V3 — случилось неожиданно.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "The prize was given to the youngest dancer.",
       "ok": true,
       "why": "Начали с вещи — перед человеком to. Верно.",
       "brief": "Верно: was given to."
      },
      {
       "s": "The concert was happened in the park.",
       "ok": false,
       "why": "У *happen* пассива нет: *The concert happened in the park*.",
       "brief": "happen — без пассива."
      },
      {
       "s": "I was offered a part in the musical.",
       "ok": true,
       "why": "Пассив с человека: I was offered. Верно.",
       "brief": "Верно: I was offered."
      },
      {
       "s": "This jacket is suited you.",
       "ok": false,
       "why": "У *suit* пассива нет: *This jacket suits you*.",
       "brief": "suit — без пассива."
      },
      {
       "s": "He got stuck in the lift for an hour.",
       "ok": true,
       "why": "get + V3 — случилось неожиданно. Верно.",
       "brief": "Верно: got stuck."
      }
     ],
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "У give, offer, send — два пассива. happen, suit, fit — без пассива. get + V3 — неожиданно.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "We were sent two free tickets.",
        "ok": true,
        "why": "Пассив с человека: We were sent. Верно.",
        "brief": "Верно: we were sent."
       },
       {
        "s": "Everyone was arrived on time.",
        "ok": false,
        "why": "У *arrive* пассива нет: *Everyone arrived on time*.",
        "brief": "arrive — без пассива."
       },
       {
        "s": "The actors were shown to their dressing rooms.",
        "ok": true,
        "why": "be + V3: were shown. Верно.",
        "brief": "Верно: were shown."
       },
       {
        "s": "Tom is resembled by his dad.",
        "ok": false,
        "why": "У *resemble* пассива нет: *Tom resembles his dad*.",
        "brief": "resemble — без пассива."
       },
       {
        "s": "My phone got broken at the concert.",
        "ok": true,
        "why": "get + V3 — случилось неожиданно. Верно.",
        "brief": "Верно: got broken."
       }
      ],
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "У give, send, show — пассив бывает. arrive, resemble — без пассива. get + V3 — неожиданно."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Give, send, offer, show, lend: *Kate was given a prize* / *A prize was given to Kate*. Без пассива: happen, take place, arrive, disappear, fit, suit, resemble. *get* + V3 — случилось неожиданно.",
   "items": [
    {
     "s": "Kate was gave a prize for her dance.",
     "bad": 2,
     "fix": [
      "given"
     ],
     "why": "После was — V3: *given*.",
     "wrong": [
      {
       "a": [
        "give",
        "giving"
       ],
       "why": "Приз дали Кейт — пассив, V3: *given*."
      }
     ],
     "pick": {
      "1": "was стоит правильно — ошибка в глаголе после него.",
      "0": "Начинать с человека — верно: Kate was given…"
     },
     "retry": {
      "s": "We were send an invitation to the premiere.",
      "bad": 2,
      "fix": [
       "sent"
      ],
      "why": "После were — V3: *sent*.",
      "wrong": [
       {
        "a": [
         "sended",
         "sending"
        ],
        "why": "V3 от send — *sent*."
       }
      ],
      "pick": {
       "1": "were стоит правильно — ошибка в глаголе после него.",
       "0": "Начинать с человека — верно: We were sent…"
      }
     }
    },
    {
     "s": "Dad got hurted while he was playing football.",
     "bad": 2,
     "fix": [
      "hurt"
     ],
     "why": "V3 от hurt — тоже *hurt*: got hurt.",
     "wrong": [
      {
       "a": [
        "hurting",
        "hurts"
       ],
       "why": "После got — V3: *hurt*."
      }
     ],
     "pick": {
      "1": "got стоит правильно: случилось неожиданно. Ошибка в слове после него."
     },
     "retry": {
      "s": "We got lose in the theme park.",
      "bad": 2,
      "fix": [
       "lost"
      ],
      "why": "После got — V3: *lost*.",
      "wrong": [
       {
        "a": [
         "losed",
         "losing"
        ],
        "why": "V3 от lose — *lost*."
       }
      ],
      "pick": {
       "1": "got стоит правильно: случилось неожиданно. Ошибка в слове после него."
      }
     }
    },
    {
     "s": "A prize was given at the best dancer.",
     "bad": 4,
     "fix": [
      "to"
     ],
     "why": "Начали с вещи — перед человеком *to*: given to the best dancer.",
     "wrong": [
      {
       "a": [
        "by"
       ],
       "why": "*by* — кто вручил. А приз получил лучший танцор: given *to*."
      }
     ],
     "pick": {
      "3": "given — верная форма V3. Ошибка в слове перед человеком."
     },
     "retry": {
      "s": "The tickets were sent at all the winners.",
      "bad": 4,
      "fix": [
       "to"
      ],
      "why": "Начали с вещи — перед людьми *to*: sent to all the winners.",
      "wrong": [
       {
        "a": [
         "by"
        ],
        "why": "*by* — кто отправил. А билеты получили победители: sent *to*."
       }
      ],
      "pick": {
       "3": "sent — верная форма V3. Ошибка в слове перед людьми."
      }
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Как это сказать по-английски?",
   "say": "Соедини русскую фразу с английской.",
   "hint": "Give, send, offer, show, lend: *Kate was given a prize* / *A prize was given to Kate*. Без пассива: happen, take place, arrive, disappear, fit, suit, resemble. *get* + V3 — случилось неожиданно.",
   "items": [
    {
     "pairs": [
      {
       "l": "Мне подарили книгу.",
       "r": "I was given a book.",
       "why": "Подарили мне — пассив с человека: I was given."
      },
      {
       "l": "Мне показали сцену.",
       "r": "I was shown the stage.",
       "why": "Показали мне — пассив с человека: I was shown."
      },
      {
       "l": "Я потерялся.",
       "r": "I got lost.",
       "why": "Случилось неожиданно: get + V3 — got lost."
      },
      {
       "l": "Я поранился.",
       "r": "I got hurt.",
       "why": "Случилось неожиданно: get + V3 — got hurt."
      },
      {
       "l": "Это мне идёт.",
       "r": "It suits me.",
       "why": "suit — без пассива: It suits me."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Нам прислали билеты.",
        "r": "We were sent tickets.",
        "why": "Прислали нам — пассив с человека: We were sent."
       },
       {
        "l": "Нам предложили помощь.",
        "r": "We were offered help.",
        "why": "Предложили нам — пассив с человека: We were offered."
       },
       {
        "l": "Мы застряли в лифте.",
        "r": "We got stuck in the lift.",
        "why": "Случилось неожиданно: get + V3 — got stuck."
       },
       {
        "l": "Это случилось вчера.",
        "r": "It happened yesterday.",
        "why": "happen — без пассива: It happened."
       },
       {
        "l": "Он похож на отца.",
        "r": "He resembles his father.",
        "why": "resemble — без пассива: He resembles."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Два дополнения: начинаем с человека — без *to*. happen, take place — без пассива. Одно слово лишнее.",
   "items": [
    {
     "ru": "Победителю вручили золотую медаль.",
     "words": [
      "the",
      "winner",
      "was",
      "given",
      "a",
      "gold",
      "medal"
     ],
     "answer": "The winner was given a gold medal.",
     "why": "Начинаем с человека: *The winner was given* a gold medal — без to.",
     "extra": [
      "to"
     ],
     "extraWhy": {
      "to": "to нужен, только если начинаем с вещи: A gold medal was given to the winner."
     },
     "other": "Начни с The winner …",
     "retry": {
      "ru": "Нам показали старые костюмы.",
      "words": [
       "we",
       "were",
       "shown",
       "the",
       "old",
       "costumes"
      ],
      "answer": "We were shown the old costumes.",
      "why": "Начинаем с человека: *We were shown* the old costumes.",
      "extra": [
       "us"
      ],
      "extraWhy": {
       "us": "В начале предложения — we, а не us: *We were shown…*"
      },
      "other": "Начни с We …"
     }
    },
    {
     "ru": "Концерт состоялся в парке.",
     "words": [
      "the",
      "concert",
      "took",
      "place",
      "in",
      "the",
      "park"
     ],
     "answer": "The concert took place in the park.",
     "why": "*take place* — без пассива: took place.",
     "extra": [
      "was"
     ],
     "extraWhy": {
      "was": "У take place пассива нет: *took place*, без was."
     },
     "other": "Начни с The concert …",
     "retry": {
      "ru": "Что-то странное случилось на сцене.",
      "words": [
       "something",
       "strange",
       "happened",
       "on",
       "the",
       "stage"
      ],
      "answer": "Something strange happened on the stage.",
      "why": "*happen* — без пассива: happened.",
      "extra": [
       "was"
      ],
      "extraWhy": {
       "was": "У happen пассива нет: *happened*, без was."
      },
      "other": "Начни с Something …"
     }
    }
   ]
  }
 ]
};
