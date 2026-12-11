/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-ing-or-to-object",
 "grade": 10,
 "group": "10+",
 "module": "Module 2 · Living & Spending",
 "topic": "Infinitive vs -ing (difference in meaning)",
 "title": "allow us to / allow -ing, sorry to / sorry for, afraid to / afraid of",
 "memo": {
  "rule": "После *advise, allow, encourage, permit, require* всё решает, есть ли после глагола {p:кто-то}: есть — {b:to + V}, нет — {o:V-ing}. В пассиве — только {b:to + V}. А у *be sorry* и *be afraid* смысл зависит от формы.",
  "table": {
   "title": "advise, allow, encourage, permit, require",
   "head": [
    "",
    "Модель",
    "Пример"
   ],
   "rows": [
    [
     "Есть кто",
     "allow + {p:кто} + {b:to} V",
     "They allow {p:us} {b:to pay} by card.\nНам разрешают платить картой."
    ],
    [
     "Нет кого",
     "allow + V{o:‑ing}",
     "They allow {o:paying} by card.\nЗдесь можно платить картой."
    ],
    [
     "Пассив",
     "be allowed + {b:to} V",
     "We {g:are allowed} {b:to pay} by card.\nНам разрешено платить картой."
    ]
   ]
  },
  "tables": [
   {
    "title": "be sorry, be afraid: смысл зависит от формы",
    "head": [
     "Форма",
     "Значит",
     "Пример"
    ],
    "rows": [
     [
      "sorry {b:to} V",
      "*жаль* (сейчас)",
      "I'm sorry {b:to hear} that.\nМне жаль это слышать."
     ],
     [
      "sorry {p:for} V{o:‑ing}",
      "*прости, что* (уже сделал)",
      "I'm sorry {p:for shouting}.\nПрости, что накричал."
     ],
     [
      "afraid {b:to} V",
      "*не решаюсь* сделать",
      "I'm afraid {b:to ask}.\nЯ не решаюсь спросить."
     ],
     [
      "afraid {p:of} V{o:‑ing}",
      "*боюсь, что случится*",
      "I'm afraid {p:of falling}.\nБоюсь упасть."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "They don't allow us using phones.",
    "good": "They don't allow us to use phones.",
    "why": "Есть *кто* (us) — дальше *to* + V."
   },
   {
    "bad": "We were advised booking early.",
    "good": "We were advised to book early.",
    "why": "В пассиве — только *to* + V."
   },
   {
    "bad": "I'm sorry for forget your birthday.",
    "good": "I'm sorry for forgetting your birthday.",
    "why": "После *for* и *of* — глагол с *-ing*."
   }
  ],
  "remember": "Есть {p:кто} → {b:to} V; нет {p:кого} → V{o:‑ing}; пассив → только {b:to} V. После {p:for} и {p:of} — всегда V{o:‑ing}.",
  "note": "*advise* — советовать, *encourage* — поощрять, побуждать, *permit* — разрешать (официально), *require* — требовать. *afraid to* — сам не решаюсь; *afraid of -ing* — боюсь, что это случится само (потерять, упасть, заблудиться).",
  "examples": [
   {
    "en": "My parents encourage me to save part of my pocket money.",
    "ru": "Родители побуждают меня откладывать часть карманных денег."
   },
   {
    "en": "This shop doesn't permit returning sale items.",
    "ru": "Этот магазин не принимает обратно товары со скидкой."
   },
   {
    "en": "Customers are required to show their receipt.",
    "ru": "Покупатели обязаны показать чек."
   },
   {
    "en": "I'm sorry for losing your umbrella.",
    "ru": "Прости, что потерял твой зонт."
   },
   {
    "en": "Mia was afraid of losing her purse in the crowd.",
    "ru": "Мия боялась потерять кошелёк в толпе."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "to + V или V-ing?",
   "say": "Какая форма глагола нужна? Разложи по столбикам.",
   "hint": "Смотри, есть ли после allow / advise / encourage / permit / require «кто». Есть — *to V*. Нет — *V-ing*. Пассив (*are encouraged*) — только *to V*.",
   "items": [
    {
     "cols": [
      "to + V",
      "V-ing"
     ],
     "cards": [
      {
       "t": "The shop assistant advised me … (keep) the receipt.",
       "c": 0,
       "why": "Есть «кто» — *me*: advised me *to keep*."
      },
      {
       "t": "The shop assistant advised … (keep) the receipt.",
       "c": 1,
       "why": "«Кого» нет: advised *keeping*."
      },
      {
       "t": "The café doesn't allow … (bring) your own food.",
       "c": 1,
       "why": "«Кого» нет: doesn't allow *bringing*."
      },
      {
       "t": "The café doesn't allow customers … (bring) their own food.",
       "c": 0,
       "why": "Есть «кто» — *customers*: allow customers *to bring*."
      },
      {
       "t": "Shoppers are encouraged … (use) their own bags.",
       "c": 0,
       "why": "Пассив (*are encouraged*) — только *to use*."
      },
      {
       "t": "The museum doesn't permit … (use) flash.",
       "c": 1,
       "why": "«Кого» нет: doesn't permit *using*."
      }
     ],
     "why": "Есть «кто» после advise / allow / encourage / permit / require или пассив — to + V. «Кого» нет — V-ing.",
     "retry": {
      "cols": [
       "to + V",
       "V-ing"
      ],
      "cards": [
       {
        "t": "Our teacher encouraged us … (start) a school fair.",
        "c": 0,
        "why": "Есть «кто» — *us*: encouraged us *to start*."
       },
       {
        "t": "Our teacher encouraged … (sell) old toys at the fair.",
        "c": 1,
        "why": "«Кого» нет: encouraged *selling*."
       },
       {
        "t": "The cinema doesn't permit … (take) photos.",
        "c": 1,
        "why": "«Кого» нет: doesn't permit *taking*."
       },
       {
        "t": "The cinema doesn't permit visitors … (take) photos.",
        "c": 0,
        "why": "Есть «кто» — *visitors*: permit visitors *to take*."
       },
       {
        "t": "Workers are required … (wear) a name badge.",
        "c": 0,
        "why": "Пассив (*are required*) — только *to wear*."
       },
       {
        "t": "The website advises … (compare) prices first.",
        "c": 1,
        "why": "«Кого» нет: advises *comparing*."
       }
      ],
      "why": "Есть «кто» после advise / allow / encourage / permit / require или пассив — to + V. «Кого» нет — V-ing."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "allow без «кого» — V-ing. *sorry for -ing* — прости, что сделал; *sorry to* — жаль. *afraid of -ing* — боюсь, что случится; *afraid to* — не решаюсь.",
   "items": [
    {
     "q": "The shopping centre doesn't allow ___ inside.",
     "opts": [
      {
       "t": "smoking",
       "why": "После *allow* нет «кого» — V-ing: allow *smoking*.",
       "ok": true
      },
      {
       "t": "to smoke",
       "why": "*to smoke* — если есть «кто»: allow *people* to smoke. Здесь «кого» нет — *smoking*."
      },
      {
       "t": "smoke",
       "why": "После *allow* голый глагол нельзя. «Кого» нет — *smoking*."
      }
     ],
     "retry": {
      "q": "The bank requires customers ___ a form.",
      "opts": [
       {
        "t": "to fill in",
        "why": "Есть «кто» — *customers*: requires customers *to fill in*.",
        "ok": true
       },
       {
        "t": "filling in",
        "why": "V-ing — когда «кого» нет. Здесь есть *customers* — значит, *to fill in*."
       },
       {
        "t": "fill in",
        "why": "Нужна частица *to*: customers *to fill in*."
       }
      ]
     }
    },
    {
     "q": "I'm really sorry ___ so rude to you yesterday.",
     "opts": [
      {
       "t": "for being",
       "why": "Извиняешься за то, что уже сделал (*yesterday*), — *sorry for + -ing*: sorry *for being* rude.",
       "ok": true
      },
      {
       "t": "to be",
       "why": "*sorry to* — «жаль» о том, что сейчас. Тут извинение за вчерашнее — *for being*."
      },
      {
       "t": "of being",
       "why": "С *sorry* извиняются через *for*, не *of*: sorry *for being*."
      }
     ],
     "retry": {
      "q": "We're sorry ___ that your shop is closing.",
      "opts": [
       {
        "t": "to hear",
        "why": "«Жаль это слышать» — *sorry to*: sorry *to hear*.",
        "ok": true
       },
       {
        "t": "for hearing",
        "why": "*sorry for + -ing* — «прости, что я это сделал». Тут не извинение, а «жаль» — *to hear*."
       },
       {
        "t": "of hearing",
        "why": "С *sorry* не бывает *of*. «Жаль слышать» — *sorry to hear*."
       }
      ]
     }
    },
    {
     "q": "Olivia is afraid ___ her bag on the bus, so she holds it tightly.",
     "opts": [
      {
       "t": "of losing",
       "why": "Боится, что это случится само (*потерять*), — *afraid of + -ing*.",
       "ok": true
      },
      {
       "t": "to lose",
       "why": "*afraid to* — «не решаюсь сделать». Терять нарочно никто не собирается: тут *afraid of losing*."
      },
      {
       "t": "of lose",
       "why": "После *of* — глагол с *-ing*: *of losing*."
      }
     ],
     "retry": {
      "q": "Ben broke his new phone and now he's afraid ___ his parents.",
      "opts": [
       {
        "t": "to tell",
        "why": "Сам не решается сказать — *afraid to + V*: afraid *to tell*.",
        "ok": true
       },
       {
        "t": "tell",
        "why": "После *afraid* нужна частица *to*: afraid *to tell*."
       },
       {
        "t": "for telling",
        "why": "С *afraid* не бывает *for*. Не решается сделать — *afraid to tell*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Поставь глагол из скобок в нужную форму.",
   "hint": "Есть «кто» после глагола — *to V*. «Кого» нет — *V-ing*. Пассив (*are permitted*) — только *to V*.",
   "items": [
    {
     "q": "Our parents encourage us ___ (save) part of our pocket money.",
     "answers": [
      "to save"
     ],
     "why": "Есть «кто» — *us*: encourage us *to save*.",
     "wrong": [
      {
       "a": [
        "saving"
       ],
       "why": "V-ing — когда «кого» нет. Здесь есть *us* — значит, *to save*."
      },
      {
       "a": [
        "save"
       ],
       "why": "Нужна частица *to*: encourage us *to save*."
      }
     ],
     "other": "Есть «кто» — to + V.",
     "retry": {
      "q": "Our teacher advised us ___ (compare) prices online.",
      "answers": [
       "to compare"
      ],
      "why": "Есть «кто» — *us*: advised us *to compare*.",
      "wrong": [
       {
        "a": [
         "comparing"
        ],
        "why": "V-ing — когда «кого» нет. Здесь есть *us* — значит, *to compare*."
       },
       {
        "a": [
         "compare"
        ],
        "why": "Нужна частица *to*: advised us *to compare*."
       }
      ],
      "other": "Есть «кто» — to + V."
     }
    },
    {
     "q": "Customers are not permitted ___ (bring) drinks into the cinema.",
     "answers": [
      "to bring"
     ],
     "why": "Пассив *are not permitted* — только *to bring*.",
     "wrong": [
      {
       "a": [
        "bringing"
       ],
       "why": "В пассиве -ing не ставим — только *to bring*."
      },
      {
       "a": [
        "bring"
       ],
       "why": "Нужна частица *to*: permitted *to bring*."
      }
     ],
     "other": "Пассив — только to + V.",
     "retry": {
      "q": "Visitors are required ___ (leave) their bags at the entrance.",
      "answers": [
       "to leave"
      ],
      "why": "Пассив *are required* — только *to leave*.",
      "wrong": [
       {
        "a": [
         "leaving"
        ],
        "why": "В пассиве -ing не ставим — только *to leave*."
       },
       {
        "a": [
         "leave"
        ],
        "why": "Нужна частица *to*: required *to leave*."
       }
      ],
      "other": "Пассив — только to + V."
     }
    },
    {
     "q": "The shop assistant advised ___ (keep) the receipt.",
     "answers": [
      "keeping"
     ],
     "why": "После *advised* нет «кого» — V-ing: advised *keeping*.",
     "wrong": [
      {
       "a": [
        "to keep"
       ],
       "why": "*to keep* — если есть «кто»: advised *me* to keep. Здесь «кого» нет — *keeping*."
      },
      {
       "a": [
        "keep"
       ],
       "why": "После *advise* голый глагол нельзя. «Кого» нет — *keeping*."
      }
     ],
     "other": "«Кого» нет — V-ing.",
     "retry": {
      "q": "This shop doesn't permit ___ (return) sale items.",
      "answers": [
       "returning"
      ],
      "why": "После *permit* нет «кого» — V-ing: permit *returning*.",
      "wrong": [
       {
        "a": [
         "to return"
        ],
        "why": "*to return* — если есть «кто»: permit *customers* to return. Здесь «кого» нет — *returning*."
       },
       {
        "a": [
         "return"
        ],
        "why": "После *permit* голый глагол нельзя. «Кого» нет — *returning*."
       }
      ],
      "other": "«Кого» нет — V-ing."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что это значит?",
   "say": "Соедини английскую фразу с переводом.",
   "hint": "*sorry to* — жаль; *sorry for -ing* — прости, что… *afraid to* — не решаюсь; *afraid of -ing* — боюсь, что случится.",
   "items": [
    {
     "pairs": [
      {
       "l": "I'm sorry to hear that.",
       "r": "Мне жаль это слышать.",
       "why": "*sorry to* — «жаль» (сейчас)."
      },
      {
       "l": "I'm sorry for shouting.",
       "r": "Прости, что накричал.",
       "why": "*sorry for -ing* — извиняюсь за то, что уже сделал."
      },
      {
       "l": "I'm afraid to ask.",
       "r": "Я не решаюсь спросить.",
       "why": "*afraid to* — сам не решаюсь сделать."
      },
      {
       "l": "I'm afraid of getting lost.",
       "r": "Боюсь заблудиться.",
       "why": "*afraid of -ing* — боюсь, что это случится."
      },
      {
       "l": "We aren't allowed to park here.",
       "r": "Нам здесь нельзя парковаться.",
       "why": "*aren't allowed to* — «не разрешено»; пассив — *to V*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I'm sorry to tell you this.",
        "r": "Мне жаль тебе это сообщать.",
        "why": "*sorry to* — «жаль» (сейчас)."
       },
       {
        "l": "I'm sorry for breaking your cup.",
        "r": "Прости, что разбил твою чашку.",
        "why": "*sorry for -ing* — извиняюсь за то, что уже сделал."
       },
       {
        "l": "She's afraid to jump.",
        "r": "Она не решается прыгнуть.",
        "why": "*afraid to* — сама не решается сделать."
       },
       {
        "l": "She's afraid of slipping.",
        "r": "Она боится поскользнуться.",
        "why": "*afraid of -ing* — боится, что это случится."
       },
       {
        "l": "The doctor advised me to rest.",
        "r": "Врач посоветовал мне отдохнуть.",
        "why": "*advised me to* — «посоветовал мне»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "После аквапарка",
   "say": "Выбери подходящую форму в каждой реплике.",
   "hint": "После *for* и *of* — V-ing. *sorry to* — жаль; *sorry for* — прости, что сделал. Пассив (*aren't allowed*) — только *to V*.",
   "items": [
    {
     "names": [
      "Mia",
      "Jack"
     ],
     "scene": "Мия встречает Джека после выходных в аквапарке.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Jack! I'm sorry ___ your call on Saturday.",
       "opts": [
        {
         "t": "for missing",
         "why": "Извиняется за то, что уже было, — *sorry for + -ing*.",
         "ok": true
        },
        {
         "t": "to miss",
         "why": "*sorry to* — «жаль» о том, что сейчас. Звонок был в субботу — *for missing*."
        },
        {
         "t": "of missing",
         "why": "С *sorry* извиняются через *for*: sorry *for missing*."
        }
       ]
      },
      {
       "who": 1,
       "t": "That's OK. I wanted to send you photos, but I was afraid ___ my phone in the pool.",
       "opts": [
        {
         "t": "of dropping",
         "why": "Боялся, что это случится нечаянно, — *afraid of + -ing*.",
         "ok": true
        },
        {
         "t": "to drop",
         "why": "*afraid to* — «не решаюсь сделать». Ронять нарочно никто не собирается: *afraid of dropping*."
        },
        {
         "t": "of drop",
         "why": "После *of* — глагол с *-ing*: *of dropping*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Good idea. Swimmers aren't allowed ___ phones near the water anyway.",
       "opts": [
        {
         "t": "to use",
         "why": "Пассив *aren't allowed* — только *to use*.",
         "ok": true
        },
        {
         "t": "using",
         "why": "В пассиве -ing не ставим — только *to use*."
        },
        {
         "t": "use",
         "why": "Нужна частица *to*: aren't allowed *to use*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And the water slides were closed."
      },
      {
       "who": 0,
       "t": "Oh no, I'm sorry ___ that!",
       "opts": [
        {
         "t": "to hear",
         "why": "«Жаль это слышать» — *sorry to hear*.",
         "ok": true
        },
        {
         "t": "for hearing",
         "why": "*sorry for -ing* — «прости, что сделал». Тут не извинение, а «жаль»: *sorry to hear*."
        },
        {
         "t": "hear",
         "why": "Нужна частица *to*: sorry *to hear*."
        }
       ]
      }
     ],
     "why": "sorry for -ing — прости, что сделал; sorry to — жаль; afraid of -ing — боюсь, что случится; пассив be allowed — только to V.",
     "retry": {
      "names": [
       "Lily",
       "Max"
      ],
      "scene": "Лили и Макс обсуждают новую подработку Макса в кафе.",
      "lines": [
       {
        "who": 0,
        "t": "How's your new job at the café?"
       },
       {
        "who": 1,
        "t": "Fine, but we're required ___ a uniform.",
        "opts": [
         {
          "t": "to wear",
          "why": "Пассив *are required* — только *to wear*.",
          "ok": true
         },
         {
          "t": "wearing",
          "why": "В пассиве -ing не ставим — только *to wear*."
         },
         {
          "t": "wear",
          "why": "Нужна частица *to*: required *to wear*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Do you like the manager?"
       },
       {
        "who": 1,
        "t": "Yes, she encourages us ___ new ideas.",
        "opts": [
         {
          "t": "to suggest",
          "why": "Есть «кто» — *us*: encourages us *to suggest*.",
          "ok": true
         },
         {
          "t": "suggesting",
          "why": "V-ing — когда «кого» нет. Здесь есть *us* — значит, *to suggest*."
         },
         {
          "t": "suggest",
          "why": "Нужна частица *to*: encourages us *to suggest*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! I'd be afraid ___ the orders in a new job.",
        "opts": [
         {
          "t": "of forgetting",
          "why": "Боялась бы, что это случится, — *afraid of + -ing*.",
          "ok": true
         },
         {
          "t": "to forget",
          "why": "*afraid to* — «не решаюсь сделать». Забывают не нарочно: *afraid of forgetting*."
         },
         {
          "t": "of forget",
          "why": "После *of* — глагол с *-ing*: *of forgetting*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Me too. Yesterday I broke two cups and said I was sorry ___ them.",
        "opts": [
         {
          "t": "for breaking",
          "why": "Извинился за то, что уже сделал, — *sorry for + -ing*.",
          "ok": true
         },
         {
          "t": "to break",
          "why": "*sorry to* — «жаль» о том, что сейчас. Чашки уже разбиты — *for breaking*."
         },
         {
          "t": "of breaking",
          "why": "С *sorry* извиняются через *for*: sorry *for breaking*."
         }
        ]
       }
      ],
      "why": "Пассив — только to V; есть «кто» — to V; afraid of -ing — боюсь, что случится; sorry for -ing — прости, что сделал."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Проверь, есть ли «кто» после глагола и не пассив ли это. После *for* и *of* — всегда V-ing.",
   "items": [
    {
     "q": "Какое предложение составлено неправильно?",
     "cards": [
      {
       "t": "We were advised taking a map.",
       "why": "В пассиве -ing нельзя: We were advised *to take* a map. Поэтому лишнее.",
       "ok": true
      },
      {
       "t": "I'm sorry for losing your book.",
       "why": "Верно: прости, что потерял, — *sorry for -ing*."
      },
      {
       "t": "I'm sorry to hear about your exam.",
       "why": "Верно: «жаль слышать» — *sorry to*."
      },
      {
       "t": "She's afraid of falling off the horse.",
       "why": "Верно: боится, что упадёт, — *afraid of -ing*."
      },
      {
       "t": "He was afraid to ask the price.",
       "why": "Верно: не решался спросить — *afraid to*."
      }
     ],
     "why": "Пассив — только to V; sorry for -ing / sorry to; afraid of -ing / afraid to.",
     "retry": {
      "q": "Какое предложение составлено неправильно?",
      "cards": [
       {
        "t": "They encouraged us joining the club.",
        "why": "Есть «кто» (us) — нужно *to V*: encouraged us *to join*. Поэтому лишнее.",
        "ok": true
       },
       {
        "t": "They encouraged joining the club.",
        "why": "Верно: «кого» нет — V-ing."
       },
       {
        "t": "We were encouraged to join the club.",
        "why": "Верно: пассив — *to V*."
       },
       {
        "t": "I'm sorry for being late.",
        "why": "Верно: прости, что опоздал, — *sorry for -ing*."
       },
       {
        "t": "I was afraid of missing the bus.",
        "why": "Верно: боялся, что опоздает на автобус, — *afraid of -ing*."
       }
      ],
      "why": "Есть «кто» — to V; «кого» нет — V-ing; пассив — to V; после for / of — V-ing."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "Пассив: *allow customers to…* → *Customers aren't allowed to…* Убрал «кого» — глагол с -ing: *advised us to book* → *advised booking*.",
   "items": [
    {
     "src": "The shop doesn't allow customers to try on swimsuits.",
     "task": "Перестрой в пассив. Начни: Customers aren't allowed…",
     "answers": [
      "Customers aren't allowed to try on swimsuits.",
      "Customers are not allowed to try on swimsuits."
     ],
     "why": "Пассив *be allowed* — только *to V*: Customers aren't allowed *to try on*.",
     "wrong": [
      {
       "a": [
        "Customers aren't allowed trying on swimsuits.",
        "Customers are not allowed trying on swimsuits."
       ],
       "why": "В пассиве -ing не ставим — только *to try on*."
      },
      {
       "a": [
        "Customers aren't allowed try on swimsuits.",
        "Customers are not allowed try on swimsuits."
       ],
       "why": "Нужна частица *to*: allowed *to try on*."
      }
     ],
     "other": "Начни так: Customers aren't allowed to … — дальше без изменений.",
     "retry": {
      "src": "The school encourages pupils to recycle paper.",
      "task": "Перестрой в пассив. Начни: Pupils are encouraged…",
      "answers": [
       "Pupils are encouraged to recycle paper."
      ],
      "why": "Пассив *be encouraged* — только *to V*: Pupils are encouraged *to recycle*.",
      "wrong": [
       {
        "a": [
         "Pupils are encouraged recycling paper."
        ],
        "why": "В пассиве -ing не ставим — только *to recycle*."
       },
       {
        "a": [
         "Pupils are encouraged recycle paper."
        ],
        "why": "Нужна частица *to*: encouraged *to recycle*."
       }
      ],
      "other": "Начни так: Pupils are encouraged to … — дальше без изменений."
     }
    },
    {
     "src": "The travel agent advised us to book tickets early.",
     "task": "Убери us — пусть это будет совет для всех. Начни: The travel agent advised…",
     "answers": [
      "The travel agent advised booking tickets early."
     ],
     "why": "«Кого» больше нет — значит, V-ing: advised *booking*.",
     "wrong": [
      {
       "a": [
        "The travel agent advised to book tickets early."
       ],
       "why": "*to book* — только если есть «кто» (us). Без «кого» — *booking*."
      },
      {
       "a": [
        "The travel agent advised book tickets early."
       ],
       "why": "Голый глагол нельзя. Без «кого» — *booking*."
      }
     ],
     "other": "Начни так: The travel agent advised … — глагол с -ing.",
     "retry": {
      "src": "The guide advised us to wear comfortable shoes.",
      "task": "Убери us — пусть это будет совет для всех. Начни: The guide advised…",
      "answers": [
       "The guide advised wearing comfortable shoes."
      ],
      "why": "«Кого» больше нет — значит, V-ing: advised *wearing*.",
      "wrong": [
       {
        "a": [
         "The guide advised to wear comfortable shoes."
        ],
        "why": "*to wear* — только если есть «кто» (us). Без «кого» — *wearing*."
       },
       {
        "a": [
         "The guide advised wear comfortable shoes."
        ],
        "why": "Голый глагол нельзя. Без «кого» — *wearing*."
       }
      ],
      "other": "Начни так: The guide advised … — глагол с -ing."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь: есть «кто»? пассив? После *for* и *of* — всегда V-ing.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Visitors are permitted to take photos in the hall.",
       "ok": true,
       "why": "Всё верно: пассив — *to V*.",
       "brief": "are permitted to take."
      },
      {
       "s": "I'm sorry for interrupt you.",
       "ok": false,
       "why": "После *for* — V-ing: sorry for *interrupting*.",
       "brief": "Нужно for interrupting."
      },
      {
       "s": "The coach encouraged us to train harder.",
       "ok": true,
       "why": "Всё верно: есть «кто» (us) — *to V*.",
       "brief": "encouraged us to train."
      },
      {
       "s": "Cyclists are required wearing helmets.",
       "ok": false,
       "why": "Пассив — только *to V*: are required *to wear*.",
       "brief": "Нужно required to wear."
      },
      {
       "s": "I'm afraid of forgetting my PIN code.",
       "ok": true,
       "why": "Всё верно: боюсь, что это случится, — *afraid of -ing*.",
       "brief": "afraid of forgetting."
      }
     ],
     "why": "Есть «кто» — to V; «кого» нет — V-ing; пассив — только to V; после for и of — V-ing.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Students are allowed to use the library at weekends.",
        "ok": true,
        "why": "Всё верно: пассив — *to V*.",
        "brief": "are allowed to use."
       },
       {
        "s": "She was afraid of lose her keys.",
        "ok": false,
        "why": "После *of* — V-ing: afraid of *losing*.",
        "brief": "Нужно of losing."
       },
       {
        "s": "My dad advised me to open a bank account.",
        "ok": true,
        "why": "Всё верно: есть «кто» (me) — *to V*.",
        "brief": "advised me to open."
       },
       {
        "s": "The museum doesn't permit us touching the paintings.",
        "ok": false,
        "why": "Есть «кто» (us) — *to V*: permit us *to touch*.",
        "brief": "Нужно permit us to touch."
       },
       {
        "s": "I'm sorry for breaking your headphones.",
        "ok": true,
        "why": "Всё верно: прости, что сломал, — *sorry for -ing*.",
        "brief": "sorry for breaking."
       }
      ],
      "why": "Есть «кто» — to V; «кого» нет — V-ing; пассив — только to V; после for и of — V-ing."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Есть «кто» после allow / permit — *to V*. После *for* и *of* — V-ing.",
   "items": [
    {
     "s": "The bank doesn't permit children opening an account without a parent.",
     "bad": 5,
     "fix": [
      "to open"
     ],
     "why": "Есть «кто» (children) — значит, *to V*: permit children *to open*.",
     "wrong": [
      {
       "a": [
        "open"
       ],
       "why": "Нужна частица *to*: *to open*."
      }
     ],
     "pick": {
      "4": "*children* на месте. Ошибка в глаголе после него: есть «кто» — нужен to V."
     },
     "retry": {
      "s": "My parents allow me spending my pocket money on anything.",
      "bad": 4,
      "fix": [
       "to spend"
      ],
      "why": "Есть «кто» (me) — значит, *to V*: allow me *to spend*.",
      "wrong": [
       {
        "a": [
         "spend"
        ],
        "why": "Нужна частица *to*: *to spend*."
       }
      ],
      "pick": {
       "3": "*me* на месте. Ошибка в глаголе после него: есть «кто» — нужен to V."
      }
     }
    },
    {
     "s": "Grandma was afraid of fall on the icy pavement.",
     "bad": 4,
     "fix": [
      "falling"
     ],
     "why": "После *of* — глагол с -ing: afraid of *falling*.",
     "wrong": [
      {
       "a": [
        "to fall"
       ],
       "why": "После предлога *of* не бывает *to*: afraid of *falling*."
      }
     ],
     "pick": {
      "3": "*of* на месте: боится, что упадёт, — *afraid of*. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "I'm really sorry for forget your birthday.",
      "bad": 4,
      "fix": [
       "forgetting"
      ],
      "why": "После *for* — глагол с -ing: sorry for *forgetting*.",
      "wrong": [
       {
        "a": [
         "to forget"
        ],
        "why": "После предлога *for* не бывает *to*: sorry for *forgetting*."
       }
      ],
      "pick": {
       "3": "*for* на месте: извиняешься за сделанное — *sorry for*. Ошибка в глаголе после него."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Пассив — *to V*. После *for* и *of* — V-ing.",
   "items": [
    {
     "ru": "Нам посоветовали сравнить цены.",
     "words": [
      "We",
      "were",
      "advised",
      "to",
      "compare",
      "prices"
     ],
     "extra": [
      "comparing"
     ],
     "answer": "We were advised to compare prices.",
     "why": "Пассив *were advised* — только *to V*: *to compare*.",
     "extraWhy": {
      "comparing": "В пассиве -ing не ставим: were advised *to compare*."
     },
     "other": "Начни с We were advised, потом to + глагол.",
     "retry": {
      "ru": "Детям не разрешают заходить сюда одним.",
      "words": [
       "Children",
       "aren't",
       "allowed",
       "to",
       "come",
       "in",
       "here",
       "alone"
      ],
      "extra": [
       "coming"
      ],
      "answer": "Children aren't allowed to come in here alone.",
      "why": "Пассив *aren't allowed* — только *to V*: *to come*.",
      "extraWhy": {
       "coming": "В пассиве -ing не ставим: aren't allowed *to come*."
      },
      "other": "Начни с Children aren't allowed, потом to + глагол."
     }
    },
    {
     "ru": "Прости, что я потерял твой зонт.",
     "words": [
      "I'm",
      "sorry",
      "for",
      "losing",
      "your",
      "umbrella"
     ],
     "extra": [
      "lose"
     ],
     "answer": "I'm sorry for losing your umbrella.",
     "why": "Извиняешься за сделанное — *sorry for + -ing*: *for losing*.",
     "extraWhy": {
      "lose": "После *for* — глагол с -ing: *losing*."
     },
     "other": "Начни с I'm sorry for, потом глагол с -ing.",
     "retry": {
      "ru": "Он боится потерять работу.",
      "words": [
       "He's",
       "afraid",
       "of",
       "losing",
       "his",
       "job"
      ],
      "extra": [
       "lose"
      ],
      "answer": "He's afraid of losing his job.",
      "why": "Боится, что это случится, — *afraid of + -ing*: *of losing*.",
      "extraWhy": {
       "lose": "После *of* — глагол с -ing: *losing*."
      },
      "other": "Начни с He's afraid of, потом глагол с -ing."
     }
    }
   ]
  }
 ]
};
