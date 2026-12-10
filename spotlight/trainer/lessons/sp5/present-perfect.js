/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-present-perfect",
 "grade": 5,
 "group": "10+",
 "module": "Module 10 · Holidays",
 "topic": "Present Perfect",
 "title": "Present Perfect: I have visited, she has seen",
 "memo": {
  "rule": "*Present Perfect* — «сделал, и вот результат *сейчас*»: сумка собрана, билет потерян. Строим так: *have / has + 3-я форма глагола* (V3).",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "I, you,\nwe, they\n→ {b:have}",
     "We {b:have} pack{o:ed} our bags.\nМы собрали чемоданы. (Они готовы.)"
    ],
    [
     "he, she, it\n→ {b:has}",
     "Ann {b:has} {p:lost} her ticket.\nЭнн потеряла билет. (Билета нет.)"
    ]
   ]
  },
  "tables": [
   {
    "title": "V3 правильных глаголов: + -ed, как в Past Simple",
    "head": [
     "Как пишем",
     "Пример"
    ],
    "rows": [
     [
      "обычно + {o:ed}",
      "visit → visit{o:ed}\npack → pack{o:ed}"
     ],
     [
      "на -e → + {o:d}",
      "arrive → arrive{o:d}\nmove → move{o:d}"
     ],
     [
      "согласная + y →\ny меняем на {o:ied}",
      "study → stud{o:ied}\nно: play → play{o:ed}"
     ],
     [
      "короткий глагол на\nгласную + согласную →\nудваиваем",
      "plan → pla{o:nned}\nstop → sto{o:pped}"
     ]
    ]
   },
   {
    "title": "V3 неправильных глаголов — запомнить (после have / has — {p:V3})",
    "head": [
     "Глагол",
     "V2",
     "{p:V3}"
    ],
    "rows": [
     [
      "go — идти",
      "went",
      "{p:gone}"
     ],
     [
      "see — видеть",
      "saw",
      "{p:seen}"
     ],
     [
      "be — быть",
      "was / were",
      "{p:been}"
     ],
     [
      "take — брать",
      "took",
      "{p:taken}"
     ],
     [
      "write — писать",
      "wrote",
      "{p:written}"
     ],
     [
      "break — ломать",
      "broke",
      "{p:broken}"
     ],
     [
      "buy — покупать",
      "bought",
      "{p:bought}"
     ],
     [
      "lose — терять",
      "lost",
      "{p:lost}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She have packed her bag.",
    "good": "She has packed her bag.",
    "why": "he, she, it — *has*."
   },
   {
    "bad": "We have saw the sea.",
    "good": "We have seen the sea.",
    "why": "После have — V3: see — saw — *seen*."
   },
   {
    "bad": "Dad has plan the trip.",
    "good": "Dad has planned the trip.",
    "why": "После has — V3: plan → *planned*."
   }
  ],
  "remember": "После *have / has* — всегда {p:3-я форма}: have *seen*, has *gone*. Кратко: I have = *I've*, she has = *she's*, we have = *we've*.",
  "note": "У многих неправильных глаголов V2 и V3 совпадают: buy — bought — bought, lose — lost — lost. Все формы — в таблице в конце учебника.",
  "examples": [
   {
    "en": "We have packed our bags.",
    "ru": "Мы собрали чемоданы."
   },
   {
    "en": "Dad has booked a room at the hotel.",
    "ru": "Папа забронировал номер в гостинице."
   },
   {
    "en": "Oh no! I've lost my ticket!",
    "ru": "О нет! Я потерял билет!"
   },
   {
    "en": "Ann has broken her sunglasses.",
    "ru": "Энн разбила свои солнечные очки."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "have или has?",
   "say": "Выбери, что нужно в пропуске.",
   "hint": "I, you, we, they — *have*; he, she, it (и один человек: Tom, my mum) — *has*.",
   "items": [
    {
     "q": "My parents ___ booked a hotel by the sea.",
     "opts": [
      {
       "t": "have",
       "ok": true,
       "why": "My parents — их двое, это *they* → *have booked*."
      },
      {
       "t": "has",
       "why": "*has* — для he, she, it. Родителей двое — *they*, поэтому *have*."
      }
     ],
     "retry": {
      "q": "We ___ planned our holiday.",
      "opts": [
       {
        "t": "have",
        "ok": true,
        "why": "*we* → *have planned*."
       },
       {
        "t": "has",
        "why": "*has* — для he, she, it. С we — *have*."
       }
      ]
     }
    },
    {
     "q": "Kate ___ bought a new swimsuit.",
     "opts": [
      {
       "t": "has",
       "ok": true,
       "why": "Kate — это *she* → *has bought*."
      },
      {
       "t": "have",
       "why": "*have* — для I, you, we, they. Kate — *she*, поэтому *has*."
      }
     ],
     "retry": {
      "q": "My brother ___ packed his rucksack.",
      "opts": [
       {
        "t": "has",
        "ok": true,
        "why": "My brother — это *he* → *has packed*."
       },
       {
        "t": "have",
        "why": "*have* — для I, you, we, they. Брат — *he*, поэтому *has*."
       }
      ]
     }
    },
    {
     "q": "Tom has broken his arm. Что это значит *сейчас*?",
     "opts": [
      {
       "t": "У Тома сейчас сломана рука.",
       "ok": true,
       "why": "Present Perfect показывает результат сейчас: рука сломана, Том в гипсе."
      },
      {
       "t": "Том сломает руку завтра.",
       "why": "Это было бы будущее. *has broken* — уже случилось, и результат виден сейчас."
      },
      {
       "t": "Том когда-то сломал руку, она давно зажила.",
       "why": "Present Perfect говорит о результате *сейчас*: рука сломана сейчас."
      }
     ],
     "retry": {
      "q": "I've lost my key. Что это значит *сейчас*?",
      "opts": [
       {
        "t": "Ключа у меня сейчас нет.",
        "ok": true,
        "why": "Present Perfect показывает результат сейчас: ключ потерян, открыть дверь нечем."
       },
       {
        "t": "Я потеряю ключ.",
        "why": "Это было бы будущее. *have lost* — уже случилось, и результат есть сейчас."
       },
       {
        "t": "Я когда-то потерял ключ, но потом нашёл.",
        "why": "Present Perfect говорит о результате *сейчас*: ключа нет сейчас."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Как пишется V3?",
   "say": "Разложи глаголы: как у них пишется 3-я форма.",
   "hint": "На -e — только *-d*. Согласная + y — *-ied*. Короткий глагол на гласную + согласную — удваиваем. Остальные — просто *-ed*.",
   "items": [
    {
     "cols": [
      "+ ed",
      "+ d",
      "y → ied",
      "удвоить + ed"
     ],
     "why": "visited, packed · arrived, closed · studied, tidied · planned, stopped.",
     "cards": [
      {
       "t": "visit",
       "c": 0,
       "why": "visit → *visited*: просто + ed."
      },
      {
       "t": "pack",
       "c": 0,
       "why": "pack → *packed*: просто + ed."
      },
      {
       "t": "arrive",
       "c": 1,
       "why": "arrive кончается на -e → *arrived*."
      },
      {
       "t": "close",
       "c": 1,
       "why": "close кончается на -e → *closed*."
      },
      {
       "t": "study",
       "c": 2,
       "why": "согласная d + y → *studied*."
      },
      {
       "t": "tidy",
       "c": 2,
       "why": "согласная d + y → *tidied*."
      },
      {
       "t": "plan",
       "c": 3,
       "why": "короткий, a + n → удваиваем: *planned*."
      },
      {
       "t": "stop",
       "c": 3,
       "why": "короткий, o + p → удваиваем: *stopped*."
      }
     ],
     "retry": {
      "cols": [
       "+ ed",
       "+ d",
       "y → ied",
       "удвоить + ed"
      ],
      "why": "cleaned, played · moved, phoned · carried, tried · shopped, dropped.",
      "cards": [
       {
        "t": "clean",
        "c": 0,
        "why": "clean → *cleaned*: просто + ed."
       },
       {
        "t": "play",
        "c": 0,
        "why": "гласная a + y → y не меняем: *played*."
       },
       {
        "t": "move",
        "c": 1,
        "why": "move кончается на -e → *moved*."
       },
       {
        "t": "phone",
        "c": 1,
        "why": "phone кончается на -e → *phoned*."
       },
       {
        "t": "carry",
        "c": 2,
        "why": "согласная r + y → *carried*."
       },
       {
        "t": "try",
        "c": 2,
        "why": "согласная r + y → *tried*."
       },
       {
        "t": "shop",
        "c": 3,
        "why": "короткий, o + p → удваиваем: *shopped*."
       },
       {
        "t": "drop",
        "c": 3,
        "why": "короткий, o + p → удваиваем: *dropped*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Неправильные глаголы: V3",
   "say": "Соедини глагол с его 3-й формой.",
   "hint": "3-я форма — это то, что ставим после have / has. Вспомни таблицу: go — went — *gone*.",
   "items": [
    {
     "pairs": [
      {
       "l": "go",
       "r": "gone",
       "why": "go — went — *gone*."
      },
      {
       "l": "see",
       "r": "seen",
       "why": "see — saw — *seen*."
      },
      {
       "l": "write",
       "r": "written",
       "why": "write — wrote — *written*."
      },
      {
       "l": "take",
       "r": "taken",
       "why": "take — took — *taken*."
      },
      {
       "l": "buy",
       "r": "bought",
       "why": "buy — bought — *bought* (V2 и V3 совпадают)."
      },
      {
       "l": "break",
       "r": "broken",
       "why": "break — broke — *broken*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "be",
        "r": "been",
        "why": "be — was/were — *been*."
       },
       {
        "l": "eat",
        "r": "eaten",
        "why": "eat — ate — *eaten*."
       },
       {
        "l": "swim",
        "r": "swum",
        "why": "swim — swam — *swum*."
       },
       {
        "l": "forget",
        "r": "forgotten",
        "why": "forget — forgot — *forgotten*."
       },
       {
        "l": "lose",
        "r": "lost",
        "why": "lose — lost — *lost* (V2 и V3 совпадают)."
       },
       {
        "l": "fly",
        "r": "flown",
        "why": "fly — flew — *flown*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Что уже готово?",
   "say": "Впиши have или has и 3-ю форму глагола из скобок.",
   "hint": "I, you, we, they — *have*; he, she, it — *has*. Потом V3: правильные + -ed, неправильные — по таблице.",
   "items": [
    {
     "q": "We ___ (pack) our suitcases. We're ready!",
     "answers": [
      "have packed",
      "'ve packed"
     ],
     "why": "we → *have*, pack → *packed*.",
     "wrong": [
      {
       "a": [
        "has packed"
       ],
       "why": "*has* здесь не подходит: с I, you, we, they — *have*."
      },
      {
       "a": [
        "have pack",
        "'ve pack"
       ],
       "why": "После have нужна 3-я форма глагола: *packed*."
      }
     ],
     "other": "Напиши *have* и 3-ю форму глагола pack.",
     "retry": {
      "q": "I ___ (clean) my room. It looks great!",
      "answers": [
       "have cleaned",
       "'ve cleaned"
      ],
      "why": "I → *have*, clean → *cleaned*.",
      "wrong": [
       {
        "a": [
         "has cleaned"
        ],
        "why": "*has* здесь не подходит: с I, you, we, they — *have*."
       },
       {
        "a": [
         "have clean",
         "'ve clean"
        ],
        "why": "После have нужна 3-я форма глагола: *cleaned*."
       }
      ],
      "other": "Напиши *have* и 3-ю форму глагола clean."
     }
    },
    {
     "q": "Dad ___ (buy) the train tickets. Here they are!",
     "answers": [
      "has bought",
      "'s bought"
     ],
     "why": "Dad → he → *has*, buy → *bought*.",
     "wrong": [
      {
       "a": [
        "have bought"
       ],
       "why": "*have* здесь не подходит: с he, she, it — *has*."
      },
      {
       "a": [
        "has buy",
        "'s buy"
       ],
       "why": "После has нужна 3-я форма глагола: *bought*."
      }
     ],
     "other": "Напиши *has* и 3-ю форму глагола buy.",
     "retry": {
      "q": "Mum ___ (make) sandwiches for the trip.",
      "answers": [
       "has made",
       "'s made"
      ],
      "why": "Mum → she → *has*, make → *made*.",
      "wrong": [
       {
        "a": [
         "have made"
        ],
        "why": "*have* здесь не подходит: с he, she, it — *has*."
       },
       {
        "a": [
         "has make",
         "'s make"
        ],
        "why": "После has нужна 3-я форма глагола: *made*."
       }
      ],
      "other": "Напиши *has* и 3-ю форму глагола make."
     }
    },
    {
     "q": "Oh no! Sam ___ (lose) his cap.",
     "answers": [
      "has lost",
      "'s lost"
     ],
     "why": "Sam → he → *has*, lose → *lost*.",
     "wrong": [
      {
       "a": [
        "have lost"
       ],
       "why": "*have* здесь не подходит: с he, she, it — *has*."
      },
      {
       "a": [
        "has lose",
        "'s lose"
       ],
       "why": "После has нужна 3-я форма глагола: *lost*."
      }
     ],
     "other": "Напиши *has* и 3-ю форму глагола lose.",
     "retry": {
      "q": "Oh no! Lucy ___ (break) her camera.",
      "answers": [
       "has broken",
       "'s broken"
      ],
      "why": "Lucy → she → *has*, break → *broken*.",
      "wrong": [
       {
        "a": [
         "have broken"
        ],
        "why": "*have* здесь не подходит: с he, she, it — *has*."
       },
       {
        "a": [
         "has broke",
         "'s broke"
        ],
        "why": "*broke* — это V2 (вчера). После has нужна 3-я форма: *broken*."
       },
       {
        "a": [
         "has break",
         "'s break"
        ],
        "why": "После has нужна 3-я форма глагола: *broken*."
       }
      ],
      "other": "Напиши *has* и 3-ю форму глагола break."
     }
    },
    {
     "q": "My friends ___ (arrive) at the campsite.",
     "answers": [
      "have arrived",
      "'ve arrived"
     ],
     "why": "My friends → they → *have*, arrive → *arrived* (на -e — только d).",
     "wrong": [
      {
       "a": [
        "has arrived"
       ],
       "why": "*has* здесь не подходит: с I, you, we, they — *have*."
      },
      {
       "a": [
        "have arrive",
        "'ve arrive"
       ],
       "why": "После have нужна 3-я форма глагола: *arrived*."
      }
     ],
     "other": "Напиши *have* и 3-ю форму глагола arrive.",
     "retry": {
      "q": "The children ___ (tidy) the tent.",
      "answers": [
       "have tidied",
       "'ve tidied"
      ],
      "why": "The children → they → *have*, tidy → *tidied* (y → ied).",
      "wrong": [
       {
        "a": [
         "has tidied"
        ],
        "why": "*has* здесь не подходит: с I, you, we, they — *have*."
       },
       {
        "a": [
         "have tidy",
         "'ve tidy"
        ],
        "why": "После have нужна 3-я форма глагола: *tidied*."
       }
      ],
      "other": "Напиши *have* и 3-ю форму глагола tidy."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Скорее, такси ждёт!",
   "say": "Выбери верный вариант в каждой реплике с пропуском.",
   "hint": "have / has + 3-я форма. I, you, we, they — have; he, she, it — has.",
   "items": [
    {
     "names": [
      "Mum",
      "Tom"
     ],
     "scene": "Семья уезжает на море. Такси уже у дома.",
     "lines": [
      {
       "who": 0,
       "t": "Tom, the taxi is here! Are you ready?"
      },
      {
       "who": 1,
       "t": "Yes, Mum. I ___ my bag.",
       "opts": [
        {
         "t": "have packed",
         "ok": true,
         "why": "I → *have*, pack → *packed*."
        },
        {
         "t": "has packed",
         "why": "*has* — для he, she, it. С I — *have packed*."
        },
        {
         "t": "have pack",
         "why": "После have нужна 3-я форма: *packed*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Good. And where is Lucy?"
      },
      {
       "who": 1,
       "t": "She ___ to the shop for some water.",
       "opts": [
        {
         "t": "has gone",
         "ok": true,
         "why": "she → *has*, go → *gone*: она ушла и сейчас её нет дома."
        },
        {
         "t": "has went",
         "why": "*went* — это V2. После has нужна 3-я форма: *gone*."
        },
        {
         "t": "have gone",
         "why": "*have* — для I, you, we, they. С she — *has gone*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! I ___ my sunglasses!",
       "opts": [
        {
         "t": "have lost",
         "ok": true,
         "why": "I → *have*, lose → *lost*."
        },
        {
         "t": "have losed",
         "why": "lose — неправильный глагол: lose — lost — *lost*."
        },
        {
         "t": "has lost",
         "why": "*has* — для he, she, it. С I — *have lost*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Don't worry, Mum. Dad ___ them. They're in the car!",
       "opts": [
        {
         "t": "has found",
         "ok": true,
         "why": "Dad → he → *has*, find → *found*."
        },
        {
         "t": "has find",
         "why": "После has нужна 3-я форма: find — found — *found*."
        },
        {
         "t": "have found",
         "why": "*have* — для I, you, we, they. Dad — *he*: *has found*."
        }
       ]
      }
     ],
     "why": "have / has + 3-я форма: I have packed, she has gone, I have lost, Dad has found.",
     "retry": {
      "names": [
       "Dad",
       "Emma"
      ],
      "scene": "Утро в палаточном лагере. Папа спрашивает, всё ли готово к походу.",
      "lines": [
       {
        "who": 0,
        "t": "Emma, we're going in five minutes!"
       },
       {
        "who": 1,
        "t": "OK, Dad. I ___ my boots.",
        "opts": [
         {
          "t": "have cleaned",
          "ok": true,
          "why": "I → *have*, clean → *cleaned*."
         },
         {
          "t": "has cleaned",
          "why": "*has* — для he, she, it. С I — *have cleaned*."
         },
         {
          "t": "have clean",
          "why": "После have нужна 3-я форма: *cleaned*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great. And where's Ben?"
       },
       {
        "who": 1,
        "t": "He ___ to the lake to get some water.",
        "opts": [
         {
          "t": "has gone",
          "ok": true,
          "why": "he → *has*, go → *gone*: он ушёл и сейчас его здесь нет."
         },
         {
          "t": "has went",
          "why": "*went* — это V2. После has нужна 3-я форма: *gone*."
         },
         {
          "t": "have gone",
          "why": "*have* — для I, you, we, they. С he — *has gone*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Hmm. I ___ the map!",
        "opts": [
         {
          "t": "have forgotten",
          "ok": true,
          "why": "I → *have*, forget → *forgotten*."
         },
         {
          "t": "have forgot",
          "why": "*forgot* — это V2. После have нужна 3-я форма: *forgotten*."
         },
         {
          "t": "has forgotten",
          "why": "*has* — для he, she, it. С I — *have forgotten*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No problem, Dad. Mum ___ it. It's in her bag.",
        "opts": [
         {
          "t": "has taken",
          "ok": true,
          "why": "Mum → she → *has*, take → *taken*."
         },
         {
          "t": "has took",
          "why": "*took* — это V2. После has нужна 3-я форма: *taken*."
         },
         {
          "t": "have taken",
          "why": "*have* — для I, you, we, they. Mum — *she*: *has taken*."
         }
        ]
       }
      ],
      "why": "have / has + 3-я форма: I have cleaned, he has gone, I have forgotten, Mum has taken."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди 3-ю форму",
   "hint": "Ищи слово сразу после *have* или *has*.",
   "items": [
    {
     "task": "Нажми на все глаголы в 3-й форме (после have / has).",
     "text": "Our holiday starts tomorrow! Dad has booked the hotel. Mum has bought a new suitcase. I have packed my bag. My little brother has lost his cap again!",
     "ok": [
      6,
      11,
      17,
      24
     ],
     "notes": {
      "6": "has *booked* — book → booked.",
      "11": "has *bought* — buy → bought.",
      "17": "have *packed* — pack → packed.",
      "24": "has *lost* — lose → lost.",
      "2": "*starts* — настоящее время, не 3-я форма.",
      "5": "*has* — это помощник. Отметь слово после него.",
      "16": "*have* — это помощник. Отметь слово после него."
     },
     "why": "После have / has: booked, bought, packed, lost.",
     "retry": {
      "task": "Нажми на все глаголы в 3-й форме (после have / has).",
      "text": "We are at the seaside! We have found a nice beach. My sister has made a sandcastle. Dad has taken lots of photos. I have swum in the sea!",
      "ok": [
       7,
       14,
       19,
       25
      ],
      "notes": {
       "7": "have *found* — find → found.",
       "14": "has *made* — make → made.",
       "19": "has *taken* — take → taken.",
       "25": "have *swum* — swim → swum.",
       "1": "*are* — это to be в настоящем, не 3-я форма.",
       "6": "*have* — это помощник. Отметь слово после него.",
       "13": "*has* — это помощник. Отметь слово после него."
      },
      "why": "После have / has: found, made, taken, swum."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "А теперь про другого",
   "say": "Перепиши предложение про того, кто в скобках. Помни про have / has.",
   "hint": "he, she, it (и одно имя) — *has*; I, you, we, they (и несколько людей) — *have*. 3-я форма не меняется.",
   "items": [
    {
     "src": "I have packed my bag. (Kate)",
     "task": "Перепиши про человека в скобках.",
     "answers": [
      "Kate has packed her bag.",
      "Kate's packed her bag."
     ],
     "why": "Kate → she → *has*; my → *her*. V3 packed не меняется.",
     "wrong": [
      {
       "a": [
        "Kate have packed her bag."
       ],
       "why": "Kate — *she*, поэтому *has*."
      },
      {
       "a": [
        "Kate has packed my bag."
       ],
       "why": "Кейт собрала *свою* сумку — *her bag*."
      },
      {
       "a": [
        "Kate has pack her bag.",
        "Kate has packs her bag."
       ],
       "why": "После has — 3-я форма: *packed*."
      }
     ],
     "other": "Нужно: Kate + *has* + packed + her bag.",
     "retry": {
      "src": "I have cleaned my room. (Ben)",
      "task": "Перепиши про человека в скобках.",
      "answers": [
       "Ben has cleaned his room.",
       "Ben's cleaned his room."
      ],
      "why": "Ben → he → *has*; my → *his*. V3 cleaned не меняется.",
      "wrong": [
       {
        "a": [
         "Ben have cleaned his room."
        ],
        "why": "Ben — *he*, поэтому *has*."
       },
       {
        "a": [
         "Ben has cleaned my room."
        ],
        "why": "Бен убрал *свою* комнату — *his room*."
       },
       {
        "a": [
         "Ben has clean his room.",
         "Ben has cleans his room."
        ],
        "why": "После has — 3-я форма: *cleaned*."
       }
      ],
      "other": "Нужно: Ben + *has* + cleaned + his room."
     }
    },
    {
     "src": "Dad has bought the tickets. (My parents)",
     "task": "Перепиши про тех, кто в скобках.",
     "answers": [
      "My parents have bought the tickets."
     ],
     "why": "My parents → they → *have*. V3 bought не меняется.",
     "wrong": [
      {
       "a": [
        "My parents has bought the tickets."
       ],
       "why": "Родителей двое — *they*, поэтому *have*."
      },
      {
       "a": [
        "My parents have buy the tickets.",
        "My parents have buyed the tickets."
       ],
       "why": "buy — неправильный: buy — bought — *bought*."
      }
     ],
     "other": "Нужно: My parents + *have* + bought + the tickets.",
     "retry": {
      "src": "Mum has made a cake. (We)",
      "task": "Перепиши про тех, кто в скобках.",
      "answers": [
       "We have made a cake.",
       "We've made a cake."
      ],
      "why": "We → *have*. V3 made не меняется.",
      "wrong": [
       {
        "a": [
         "We has made a cake."
        ],
        "why": "С we — *have*."
       },
       {
        "a": [
         "We have make a cake.",
         "We have maked a cake."
        ],
        "why": "make — неправильный: make — made — *made*."
       }
      ],
      "other": "Нужно: We + *have* + made + a cake."
     }
    },
    {
     "src": "We have seen the sea. (My sister)",
     "task": "Перепиши про человека в скобках.",
     "answers": [
      "My sister has seen the sea.",
      "My sister's seen the sea."
     ],
     "why": "My sister → she → *has*. V3 seen не меняется.",
     "wrong": [
      {
       "a": [
        "My sister have seen the sea."
       ],
       "why": "Сестра — *she*, поэтому *has*."
      },
      {
       "a": [
        "My sister has saw the sea."
       ],
       "why": "*saw* — V2. После has — 3-я форма: *seen*."
      },
      {
       "a": [
        "My sister has see the sea."
       ],
       "why": "После has — 3-я форма: see — saw — *seen*."
      }
     ],
     "other": "Нужно: My sister + *has* + seen + the sea.",
     "retry": {
      "src": "They have written postcards. (Tom)",
      "task": "Перепиши про человека в скобках.",
      "answers": [
       "Tom has written postcards.",
       "Tom's written postcards."
      ],
      "why": "Tom → he → *has*. V3 written не меняется.",
      "wrong": [
       {
        "a": [
         "Tom have written postcards."
        ],
        "why": "Tom — *he*, поэтому *has*."
       },
       {
        "a": [
         "Tom has wrote postcards."
        ],
        "why": "*wrote* — V2. После has — 3-я форма: *written*."
       },
       {
        "a": [
         "Tom has write postcards."
        ],
        "why": "После has — 3-я форма: write — wrote — *written*."
       }
      ],
      "other": "Нужно: Tom + *has* + written + postcards."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Без ошибок?",
   "hint": "Проверь две вещи: have или has — и стоит ли после него 3-я форма.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "We have visited the castle.",
       "ok": true,
       "why": "Всё верно: we → have, visit → visited.",
       "brief": "have visited — верно."
      },
      {
       "s": "Ann have bought a new hat.",
       "ok": false,
       "why": "Ann — she, поэтому *has*: Ann has bought a new hat.",
       "brief": "с she — has."
      },
      {
       "s": "My dad has taken the map.",
       "ok": true,
       "why": "Всё верно: dad → has, take → taken.",
       "brief": "has taken — верно."
      },
      {
       "s": "I have wrote a postcard.",
       "ok": false,
       "why": "*wrote* — V2. После have — 3-я форма: I have *written* a postcard.",
       "brief": "нужно written."
      },
      {
       "s": "They have planed their trip.",
       "ok": false,
       "why": "plan → *planned*: короткий глагол, удваиваем n.",
       "brief": "нужно planned."
      },
      {
       "s": "The boys have swum in the lake.",
       "ok": true,
       "why": "Всё верно: the boys → have, swim → swum.",
       "brief": "have swum — верно."
      }
     ],
     "why": "I, you, we, they — have; he, she, it — has. После них — 3-я форма.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "I have booked a room.",
        "ok": true,
        "why": "Всё верно: I → have, book → booked.",
        "brief": "have booked — верно."
       },
       {
        "s": "Tom have found his ball.",
        "ok": false,
        "why": "Tom — he, поэтому *has*: Tom has found his ball.",
        "brief": "с he — has."
       },
       {
        "s": "Mum has written a postcard.",
        "ok": true,
        "why": "Всё верно: Mum → has, write → written.",
        "brief": "has written — верно."
       },
       {
        "s": "We have saw a dolphin.",
        "ok": false,
        "why": "*saw* — V2. После have — 3-я форма: We have *seen* a dolphin.",
        "brief": "нужно seen."
       },
       {
        "s": "She has studyed the map.",
        "ok": false,
        "why": "study → *studied*: согласная + y → ied.",
        "brief": "нужно studied."
       },
       {
        "s": "My friends have arrived.",
        "ok": true,
        "why": "Всё верно: friends → have, arrive → arrived.",
        "brief": "have arrived — верно."
       }
      ],
      "why": "I, you, we, they — have; he, she, it — has. После них — 3-я форма."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "hint": "Проверь have / has и 3-ю форму глагола после него.",
   "items": [
    {
     "s": "My sister have lost her passport.",
     "bad": 2,
     "fix": [
      "has"
     ],
     "opts": [
      "has",
      "is",
      "are"
     ],
     "why": "My sister — she, поэтому *has lost*.",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "*is lost* — это другой смысл. Present Perfect — *has lost*."
      },
      {
       "a": [
        "are"
       ],
       "why": "*are* — для you, we, they, и это не Present Perfect. My sister — she: *has lost*."
      }
     ],
     "pick": {
      "3": "*lost* стоит верно: lose — lost — lost. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "Our teacher have booked the bus.",
      "bad": 2,
      "fix": [
       "has"
      ],
      "opts": [
       "has",
       "is",
       "are"
      ],
      "why": "Our teacher — he или she, поэтому *has booked*.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "*is booked* — это другой смысл. Present Perfect — *has booked*."
       },
       {
        "a": [
         "are"
        ],
        "why": "*are* — для you, we, they, и это не Present Perfect. Our teacher — he или she: *has booked*."
       }
      ],
      "pick": {
       "3": "*booked* стоит верно: book → booked. Ошибка в слове перед ним."
      }
     }
    },
    {
     "s": "We have took a lot of photos.",
     "bad": 2,
     "fix": [
      "taken"
     ],
     "opts": [
      "taken",
      "take",
      "taked"
     ],
     "why": "После have — 3-я форма: take — took — *taken*.",
     "wrong": [
      {
       "a": [
        "take"
       ],
       "why": "После have нужна 3-я форма: *taken*."
      },
      {
       "a": [
        "taked"
       ],
       "why": "take — неправильный глагол, такой формы нет: *taken*."
      }
     ],
     "pick": {
      "1": "*have* стоит верно: we → have. Ошибка в глаголе."
     },
     "retry": {
      "s": "I have ate all the ice cream.",
      "bad": 2,
      "fix": [
       "eaten"
      ],
      "opts": [
       "eaten",
       "eat",
       "eated"
      ],
      "why": "После have — 3-я форма: eat — ate — *eaten*.",
      "wrong": [
       {
        "a": [
         "eat"
        ],
        "why": "После have нужна 3-я форма: *eaten*."
       },
       {
        "a": [
         "eated"
        ],
        "why": "eat — неправильный глагол, такой формы нет: *eaten*."
       }
      ],
      "pick": {
       "1": "*have* стоит верно: I → have. Ошибка в глаголе."
      }
     }
    },
    {
     "s": "Dad has stoped the car.",
     "bad": 2,
     "fix": [
      "stopped"
     ],
     "opts": [
      "stopped",
      "stop",
      "stops"
     ],
     "why": "stop — короткий глагол на o + p: удваиваем, *stopped*.",
     "wrong": [
      {
       "a": [
        "stop"
       ],
       "why": "После has нужна 3-я форма: *stopped*."
      },
      {
       "a": [
        "stops"
       ],
       "why": "После has нужна 3-я форма: *stopped*."
      }
     ],
     "pick": {
      "1": "*has* стоит верно: Dad → has. Ошибка в написании глагола."
     },
     "retry": {
      "s": "Kate has tryed the local food.",
      "bad": 2,
      "fix": [
       "tried"
      ],
      "opts": [
       "tried",
       "try",
       "tries"
      ],
      "why": "try: согласная r + y → *tried*.",
      "wrong": [
       {
        "a": [
         "try"
        ],
        "why": "После has нужна 3-я форма: *tried*."
       },
       {
        "a": [
         "tries"
        ],
        "why": "После has нужна 3-я форма: *tried*."
       }
      ],
      "pick": {
       "1": "*has* стоит верно: Kate → has. Ошибка в написании глагола."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Три слова можно поставить после have / has. А одно — нет.",
   "items": [
    {
     "q": "Какое слово *не* 3-я форма?",
     "cards": [
      {
       "t": "gone",
       "why": "go — went — *gone*: 3-я форма."
      },
      {
       "t": "seen",
       "why": "see — saw — *seen*: 3-я форма."
      },
      {
       "t": "went",
       "ok": true,
       "why": "*went* — это V2 (go — went — gone). После have его не ставят."
      },
      {
       "t": "taken",
       "why": "take — took — *taken*: 3-я форма."
      }
     ],
     "why": "gone, seen, taken — 3-я форма. went — 2-я форма.",
     "retry": {
      "q": "Какое слово *не* 3-я форма?",
      "cards": [
       {
        "t": "written",
        "why": "write — wrote — *written*: 3-я форма."
       },
       {
        "t": "broke",
        "ok": true,
        "why": "*broke* — это V2 (break — broke — broken). После have его не ставят."
       },
       {
        "t": "eaten",
        "why": "eat — ate — *eaten*: 3-я форма."
       },
       {
        "t": "been",
        "why": "be — was/were — *been*: 3-я форма."
       }
      ],
      "why": "written, eaten, been — 3-я форма. broke — 2-я форма."
     }
    }
   ]
  }
 ]
};
